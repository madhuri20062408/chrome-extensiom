import React, { useState, useEffect } from 'react';

const Options = () => {
  const [hostname, setHostname] = useState('');
  const [blockedSites, setBlockedSites] = useState([]);

  useEffect(() => {
    chrome.storage.sync.get(['blockedSites'], (result) => {
      if (result.blockedSites) {
        setBlockedSites(result.blockedSites);
      }
    });
  }, []);

  const handleAddBlock = () => {
    if (hostname.trim()) {
      const newBlockedSites = [...blockedSites, hostname.trim()];
      chrome.storage.sync.set({ blockedSites: newBlockedSites }, () => {
        setBlockedSites(newBlockedSites);
        setHostname('');
      });
    }
  };

  const handleRemoveBlock = (siteToRemove) => {
    const newBlockedSites = blockedSites.filter(site => site !== siteToRemove);
    chrome.storage.sync.set({ blockedSites: newBlockedSites }, () => {
      setBlockedSites(newBlockedSites);
    });
  };

  const handleExportData = () => {
    chrome.storage.local.get(['notes', 'sessions'], (localResult) => {
      chrome.storage.sync.get(['blockedSites'], (syncResult) => {
        const dataToExport = {
          sessions: localResult.sessions || {},
          notes: localResult.notes || '',
          blockedSites: syncResult.blockedSites || []
        };
        
        const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'productivity_suite_export.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    });
  };

  return (
    <div className="container" style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '40px' }}>
      <header>
        <h1>Settings & Configuration</h1>
      </header>

      <div className="card">
        <h2 className="card-title">Website Blocker</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>
          Add hostnames to block (e.g., facebook.com, twitter.com). Settings sync across your devices.
        </p>
        
        <div className="flex-row" style={{ marginBottom: '16px' }}>
          <input 
            type="text" 
            placeholder="example.com" 
            value={hostname}
            onChange={(e) => setHostname(e.target.value)}
            data-testid="block-hostname-input"
          />
          <button onClick={handleAddBlock} data-testid="add-block-btn">
            Block
          </button>
        </div>
        
        <div data-testid="blocked-sites-list">
          {blockedSites.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No sites blocked yet.</p>
          ) : (
            blockedSites.map((site) => (
              <div key={site} className="list-item">
                <span>{site}</span>
                <button 
                  className="danger" 
                  onClick={() => handleRemoveBlock(site)}
                  style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: '16px' }}>
        <h2 className="card-title">Data Management</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>
          Export all your notes, sessions, and settings to a JSON file.
        </p>
        <button onClick={handleExportData} data-testid="export-data-btn">
          Export All Data
        </button>
      </div>
    </div>
  );
};

export default Options;
