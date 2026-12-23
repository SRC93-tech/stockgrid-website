const SUPABASE_URL = 'https://ihfuagjmkdjehndmrqnl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloZnVhZ2pta2RqZWhuZG1ycW5sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNzM2NTYsImV4cCI6MjEwMDY0OTY1Nn0.-x75iKONO1iBrBqc0SzJh0EvpY1Rtzqs5uWAJRco-tE';

function getParam(name) {
  const fromHash = new URLSearchParams(window.location.hash.substring(1)).get(name);
  return fromHash || new URLSearchParams(window.location.search).get(name);
}

function showProblem(message) {
  document.getElementById('heroCircle').style.display = 'none';
  document.getElementById('statusBadge').style.display = 'none';
  document.getElementById('stepsBox').style.display = 'none';
  document.getElementById('pageTitle').textContent = 'This link did not work';
  document.getElementById('pageDesc').textContent = message;
}

// The email link now comes straight to this page with a one-time token_hash
// (on a phone with the StockGrid app, Android opens the app instead and this
// page is never reached). Confirm it here, so the email gets verified even
// when the link is opened on a PC. Links from before that change were already
// confirmed by Supabase before redirecting here, so they carry no token_hash
// and just show the page as it is.
function showSuccess(title, description) {
  document.getElementById('heroCircle').style.display = '';
  document.getElementById('statusBadge').style.display = '';
  document.getElementById('stepsBox').style.display = '';
  document.getElementById('pageTitle').textContent = title || "You're All Set!";
  document.getElementById('pageDesc').textContent =
    description || 'Your email address has been confirmed and your administrator account is now active.';
}

(async () => {
  // Our own words only: anyone can write an error_description into a link.
  if (getParam('error') || getParam('error_code') || getParam('error_description')) {
    showProblem('This confirmation link has expired or was already used. If you have not signed in yet, open the StockGrid app and try signing in; otherwise request a new link.');
    return;
  }

  const tokenHash = getParam('token_hash');
  if (!tokenHash) return;

  // Not "Email Verified" until it really is.
  const type = getParam('type') || 'signup';
  document.getElementById('heroCircle').style.display = 'none';
  document.getElementById('statusBadge').style.display = 'none';
  document.getElementById('stepsBox').style.display = 'none';
  document.getElementById('pageTitle').textContent = 'Confirming...';
  document.getElementById('pageDesc').textContent = '';
  try {
    const response = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
      body: JSON.stringify({ type: type, token_hash: tokenHash })
    });
    if (!response.ok) throw new Error('verify failed');
    const data = await response.json().catch(() => ({}));
    // The used token has no business staying in the address bar or history.
    history.replaceState(null, '', window.location.pathname);
    if (type === 'email_change') {
      // Changing the sign-in email is confirmed from BOTH inboxes. The first
      // click comes back without a session; only the second finishes it.
      if (data.access_token) {
        showSuccess('Email changed', 'Your sign-in email address has been changed. Use the new address next time you sign in.');
      } else {
        showSuccess('Almost there', 'This link is confirmed. Open the link we also sent to your other email address (the old one and the new one both need confirming) to finish the change.');
        document.getElementById('statusBadge').style.display = 'none';
        document.getElementById('stepsBox').style.display = 'none';
      }
    } else {
      showSuccess();
    }
  } catch (err) {
    showProblem('This confirmation link has expired or was already used. If you have not signed in yet, open the StockGrid app and try signing in; otherwise request a new link.');
  }
})();
