import React, { useState, useEffect } from 'react';

const NewTab = () => {
  const [notes, setNotes] = useState('');
  const [sessions, setSessions] = useState({});
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chrome.storage.local.get(['notes', 'sessions'], (result) => {
      if (result.notes) setNotes(result.notes);
      if (result.sessions) setSessions(result.sessions);
    });
  }, []);

  const handleRestoreSession = (name) => {
    const urls = sessions[name];
    if (urls && urls.length > 0) {
      chrome.windows.create({ url: urls });
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      background: 'radial-gradient(circle at center, #1e293b 0%, #0f172a 100%)'
    }}>
      <h1 style={{
        fontSize: '6rem',
        fontWeight: 'bold',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, #818cf8, #c084fc)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: '0 4px 20px rgba(129, 140, 248, 0.2)'
      }}>
        {time}
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
        width: '100%',
        maxWidth: '1000px'
      }}>
        <div className="card" data-testid="widget-notes">
          <h2 className="card-title" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>My Notes</h2>
          <div style={{ 
            whiteSpace: 'pre-wrap', 
            minHeight: '200px',
            color: 'var(--text-primary)',
            lineHeight: '1.6'
          }}>
            {notes || <span style={{ color: 'var(--text-secondary)' }}>No notes saved yet.</span>}
          </div>
        </div>

        <div className="card" data-testid="widget-sessions">
          <h2 className="card-title" style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Saved Sessions</h2>
          <div>
            {Object.keys(sessions).length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No saved sessions.</p>
            ) : (
              Object.keys(sessions).map((name) => (
                <div key={name} className="list-item">
                  <span style={{ fontWeight: '500' }}>{name}</span>
                  <button 
                    onClick={() => handleRestoreSession(name)}
                    style={{ padding: '6px 12px' }}
                  >
                    Restore
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTab;
