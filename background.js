chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "add-to-notes",
    title: "Add page to notes",
    contexts: ["page"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "add-to-notes") {
    const textToAdd = `\n[${tab.title}](${tab.url})`;
    chrome.storage.local.get(['notes'], (result) => {
      const currentNotes = result.notes || '';
      chrome.storage.local.set({ notes: currentNotes + textToAdd });
    });
  }
});

chrome.commands.onCommand.addListener((command) => {
  if (command === "save-session") {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map(t => t.url);
      const sessionName = `Session ${new Date().toLocaleString()}`;
      chrome.storage.local.get(['sessions'], (result) => {
        const sessions = result.sessions || {};
        sessions[sessionName] = urls;
        chrome.storage.local.set({ sessions });
      });
    });
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.url) {
    chrome.storage.sync.get(['blockedSites'], (result) => {
      const blockedSites = result.blockedSites || [];
      try {
        const urlObj = new URL(tab.url);
        const hostname = urlObj.hostname;
        
        if (blockedSites.some(site => hostname.includes(site))) {
          chrome.scripting.executeScript({
            target: { tabId: tabId },
            files: ['contentScript.js']
          });
        }
      } catch (e) {
        // invalid URL, do nothing
      }
    });
  }
});
