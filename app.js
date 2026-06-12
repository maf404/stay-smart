function checkIcon() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', 'M20 6 9 17l-5-5');
  svg.appendChild(path);
  return svg;
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } finally { ta.remove(); }
}

const status = document.getElementById('copy-status');
document.querySelectorAll('.prompt-card').forEach(card => {
  const btn = card.querySelector('.copy-btn');
  if (!btn) return;
  const original = [...btn.childNodes];
  let timer;
  btn.addEventListener('click', async () => {
    const text = card.querySelector('.prompt').textContent.trim();
    try { await navigator.clipboard.writeText(text); }
    catch { fallbackCopy(text); }
    const label = document.createElement('span');
    label.textContent = 'Copied!';
    btn.classList.add('copied');
    btn.replaceChildren(checkIcon(), label);
    status.textContent = 'Prompt copied to clipboard';
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.classList.remove('copied');
      btn.replaceChildren(...original);
      status.textContent = '';
    }, 1800);
  });
});

const chips = [...document.querySelectorAll('.chipnav a')];
const byId = Object.fromEntries(chips.map(c => [c.getAttribute('href').slice(1), c]));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const chip = byId[e.target.id];
    if (!chip) return;
    if (e.isIntersecting) {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      chip.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('main .card, main .path-step').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--d', (i % 6) * 40 + 'ms');
  });
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('shown'); reveal.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
}
