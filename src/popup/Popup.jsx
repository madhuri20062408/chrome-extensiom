import React, { useState, useEffect } from 'react';

const Popup = () => {
  const [notes, setNotes] = useState('');
  const [sessions, setSessions] = useState({});
  const [sessionName, setSessionName] = useState('');

  useEffect(() => {
    chrome.storage.local.get(['notes', 'sessions'], (result) => {
      if (result.notes) setNotes(result.notes);
      if (result.sessions) setSessions(result.sessions);
    });
  }, []);

  const handleSaveNotes = () => {
    chrome.storage.local.set({ notes }, () => {
      // Could show a success message here
    });
  };

  const handleSaveSession = () => {
    const name = sessionName.trim() || `Session ${new Date().toLocaleTimeString()}`;
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map(tab => tab.url);
      const newSessions = { ...sessions, [name]: urls };
      chrome.storage.local.set({ sessions: newSessions }, () => {
        setSessions(newSessions);
        setSessionName('');
      });
    });
  };

  const handleRestoreSession = (name) => {
    const urls = sessions[name];
    if (urls && urls.length > 0) {
      chrome.windows.create({ url: urls });
    }
  };

  const handleOpenOptions = () => {
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL('options.html'));
    }
  };

  return (
    <div className="container" style={{ minWidth: '350px' }}>
      <header>
        <h1>ZoneIn Suite</h1>
        <button onClick={handleOpenOptions} data-testid="open-options-btn">
          Options
        </button>
      </header>

      <div className="card">
        <h2 className="card-title">Notes</h2>
        <textarea
          data-testid="notes-textarea"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Jot down some quick notes..."
        ></textarea>
        <button 
          onClick={handleSaveNotes} 
          data-testid="save-notes-btn"
          style={{ marginTop: '8px', width: '100%' }}
        >
          Save Notes
        </button>
      </div>

      <div className="card">
        <h2 className="card-title">Tab Sessions</h2>
        <div className="flex-row" style={{ marginBottom: '12px' }}>
          <input 
            type="text" 
            placeholder="Session name (optional)" 
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
          />
          <button onClick={handleSaveSession} data-testid="save-session-btn">
            Save
          </button>
        </div>
        
        <div data-testid="sessions-list">
          {Object.keys(sessions).length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No saved sessions.</p>
          ) : (
            Object.keys(sessions).map((name) => (
              <div key={name} className="list-item">
                <span style={{ fontSize: '0.875rem' }}>{name}</span>
                <button 
                  onClick={() => handleRestoreSession(name)}
                  data-testid={`restore-session-${name}`}
                  style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                >
                  Restore
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Popup;
