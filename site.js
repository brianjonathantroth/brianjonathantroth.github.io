// Work menu: opens on hover, click, tap or keyboard
document.querySelectorAll('.has-menu').forEach(m => {
  const b = m.querySelector('.menu-btn');
  const set = o => { m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', e => { e.stopPropagation(); set(!m.classList.contains('open')); });
  document.addEventListener('click', () => set(false));
  m.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); b.focus(); } });
  m.addEventListener('focusout', e => { if (!m.contains(e.relatedTarget)) set(false); });
});
// Contact form
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = form.querySelector('button'), note = document.getElementById('form-note');
  btn.disabled = true; btn.textContent = 'Sending...';
  try {
    const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0;
    form.reset(); note.textContent = "Thanks. I'll be in touch soon.";
  } catch { note.textContent = 'That did not go through. Please email me at troth.brianjonathan@gmail.com.'; }
  btn.disabled = false; btn.textContent = 'Send message';
});
