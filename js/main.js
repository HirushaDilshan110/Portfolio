document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('form');
const status = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (location.protocol === 'file:') {
    status.textContent = 'Run "npm start" and open http://localhost:3000 to send messages.';
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    status.textContent = data.message;
    if (res.ok) form.reset();
  } catch {
    status.textContent = 'Message not sent. Check your connection and try again.';
  } finally {
    button.disabled = false;
  }
});
