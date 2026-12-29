const $ = s => document.querySelector(s);
$('#year').textContent = new Date().getFullYear();

$('#menu').addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', open);
});

const filters = document.querySelectorAll('[data-f]');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.setAttribute('aria-pressed', b === btn));
  document.querySelectorAll('article').forEach(card => {
    card.hidden = btn.dataset.f !== 'all' && card.dataset.type !== btn.dataset.f;
  });
}));

// Paste your Formspree URL here to receive messages directly.
const FORM_ENDPOINT = '';
const EMAIL = 'you@example.com';

$('#form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, status = $('#status');
  const data = new FormData(form);
  const valid = form.checkValidity() && [...data.values()].every(v => v.trim());
  if (!valid) {
    status.textContent = 'Fill in your name, a valid email and a message.';
    return;
  }
  if (!FORM_ENDPOINT) {
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
    location.href = `mailto:${EMAIL}?subject=Portfolio enquiry&body=${encodeURIComponent(body)}`;
    status.textContent = `Finish sending in your email app. If it didn’t open, write to ${EMAIL}.`;
    return;
  }
  try {
    const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Message sent.';
  } catch {
    status.textContent = `Message not sent. Try again or email ${EMAIL}.`;
  }
});
