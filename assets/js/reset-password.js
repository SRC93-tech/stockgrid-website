const SUPABASE_URL = 'https://ihfuagjmkdjehndmrqnl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloZnVhZ2pta2RqZWhuZG1ycW5sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNzM2NTYsImV4cCI6MjEwMDY0OTY1Nn0.-x75iKONO1iBrBqc0SzJh0EvpY1Rtzqs5uWAJRco-tE';

// Reads a parameter from the URL fragment (Supabase's own redirect) or the
// query string (the link in the reset email, which goes straight to this page).
function getParam(name) {
  const fromHash = new URLSearchParams(window.location.hash.substring(1)).get(name);
  return fromHash || new URLSearchParams(window.location.search).get(name);
}

function getAccessToken() {
  return getParam('access_token');
}

// The email link carries a one-time token_hash; nothing has used it yet. It is
// exchanged for an access token only when the person submits a new password,
// so a mail scanner opening the link can't burn it, and so the StockGrid app
// (which opens the same link on a phone that has it) gets the same token.
function getTokenHash() {
  return getParam('token_hash');
}

let exchangedToken = null;

async function exchangeTokenHash(tokenHash) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_ANON_KEY },
    body: JSON.stringify({ type: 'recovery', token_hash: tokenHash })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new Error('This reset link has expired or was already used. Please request a new one from the StockGrid app.');
  }
  return data.access_token;
}

function togglePasswordVisibility(btn) {
  const input = document.getElementById(btn.getAttribute('aria-controls'));
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
  btn.style.color = isPassword ? '#818CF8' : '';
  btn.setAttribute('aria-pressed', String(isPassword));
}

function showError(msg) {
  const alertBox = document.getElementById('errorAlert');
  alertBox.textContent = msg;
  alertBox.style.display = 'block';
}

async function handlePasswordReset(e) {
  e.preventDefault();
  const pw1 = document.getElementById('newPassword').value;
  const pw2 = document.getElementById('confirmPassword').value;
  const submitBtn = document.getElementById('submitBtn');

  if (pw1.length < 8) {
    showError('Password must be at least 8 characters long.');
    return;
  }
  if (pw1 !== pw2) {
    showError('Passwords do not match. Please verify and re-enter.');
    return;
  }

  let token = getAccessToken() || exchangedToken;
  const tokenHash = getTokenHash();
  if (!token && !tokenHash) {
    showError('Missing or expired recovery token. Please request a new password reset link from the StockGrid app.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Updating...</span>';

  try {
    if (!token) {
      token = await exchangeTokenHash(tokenHash);
      exchangedToken = token; // kept so a retry (say, a too-weak password) doesn't need the spent link again
    }
    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ password: pw1 })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error_description || 'Failed to update password.');
    }

    // Show Success
    document.getElementById('errorAlert').style.display = 'none';
    document.getElementById('resetFormContainer').style.display = 'none';
    document.getElementById('successContainer').style.display = 'block';
    // The used token has no business staying in the address bar or history.
    history.replaceState(null, '', window.location.pathname);

  } catch (err) {
    showError(err.message || 'An error occurred while updating your password.');
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg><span>Update Password</span>';
  }
}

// Check token on initial load
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('passwordResetForm').addEventListener('submit', handlePasswordReset);
  document.querySelectorAll('.eye-icon').forEach((btn) => btn.addEventListener('click', () => togglePasswordVisibility(btn)));
  const token = getAccessToken();
  if (!token && window.location.hash.includes('error=')) {
    // Our own words only: anyone can write an error_description into a link.
    showError('This password recovery link is invalid or expired. Please request a new one from the StockGrid app.');
  }
});
