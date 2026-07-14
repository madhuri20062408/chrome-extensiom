document.body.innerHTML = `
  <div style="display: flex; height: 100vh; width: 100vw; justify-content: center; align-items: center; background-color: #1a202c; color: #fff; font-family: sans-serif; flex-direction: column;">
    <h1 data-testid="blocked-message" style="font-size: 3rem; margin-bottom: 1rem;">Page Blocked</h1>
    <p style="font-size: 1.2rem; color: #a0aec0;">This website is on your productivity blocklist.</p>
  </div>
`;
document.head.innerHTML = '';
