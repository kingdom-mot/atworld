{
  // always start at the top: on refresh, on back/forward, and when the browser restores a tab
  const navType = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
  const toTop = () => window.scrollTo(0, 0);
  if (navType === 'reload' || navType === 'back_forward' || !location.hash) {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    toTop(); addEventListener('load', toTop);
  }
  addEventListener('pageshow', e => { if (e.persisted) toTop(); });

  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });

  // header shadow + scroll progress
  const hd = document.getElementById('hd');
  const bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.prepend(bar);
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    hd.classList.toggle('scrolled', y > 8);
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // hero entrance
  const hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('ready')));

  // auto-stagger items that sit side by side in grids
  for (const g of document.querySelectorAll('.cards,.g3,.team,.steps,.two,.rows,.perks')) {
    [...g.children].forEach((el, i) => { if (!el.classList.contains('rv')) el.classList.add('rv'); el.style.transitionDelay = (i % 3) * 0.1 + 's'; });
  }

  // icons
  try { if (window.lucide) lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); } catch (e) {}

  // scroll reveal + counters
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - (1 - p) ** 3; el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
    for (const en of es) if (en.isIntersecting) {
      en.target.classList.add('in');
      const t = en.target; setTimeout(() => { t.style.transitionDelay = '0s'; }, 1400);
      for (const c of en.target.querySelectorAll('[data-count]')) count(c);
      io.unobserve(en.target);
    }
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' }) : null;
  for (const el of document.querySelectorAll('.rv')) io ? io.observe(el) : el.classList.add('in');

  // forms
  for (const f of document.querySelectorAll('form[data-form]')) {
    const msg = f.querySelector('.msg');
    f.addEventListener('submit', e => {
      e.preventDefault();
      const bad = [...f.querySelectorAll('[required]')].find(x => x.type === 'checkbox' ? !x.checked : !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value)));
      if (bad) { msg.textContent = bad.type === 'checkbox' ? 'Please tick the consent box so we can reply.' : 'Please complete the highlighted field.'; bad.focus(); return; }
      msg.textContent = f.dataset.form === 'career' ? 'Thank you. Your application has been received.' : 'Thank you. We will reply within one working day.';
      f.reset();
    });
  }

  // cookie notice
  const ck = document.createElement('div'); ck.className = 'ck'; ck.setAttribute('role','dialog'); ck.setAttribute('aria-label','Cookie preferences');
  ck.innerHTML = '<p>We use essential cookies to run this site and, with your permission, analytics cookies to improve it.</p><div><button data-v="all">Accept all</button><button data-v="essential">Essential only</button></div>';
  document.body.append(ck);
  let seen = null; try { seen = localStorage.getItem('atg-ck'); } catch (e) {}
  if (!seen) ck.style.display = 'block';
  ck.addEventListener('click', e => { const v = e.target.dataset.v; if (!v) return; try { localStorage.setItem('atg-ck', v); } catch (e) {} ck.style.display = 'none'; });
}
