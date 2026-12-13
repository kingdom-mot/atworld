{
  // shared header + footer
  const page = document.body.dataset.page;
  const links = [["index.html","Home"],["about.html","About us"],["services.html","Services"],["careers.html","Careers"],["contact.html","Contact us"]];
  document.getElementById('hd').innerHTML = `<div class="w">
    <a class="logo" href="index.html" aria-label="Atglobal Marketing Ltd, home"><img src="assets/logo.webp" alt="Atglobal Marketing Limited" width="138" height="40"></a>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">${links.map(([h,t])=>`<a href="${h}"${h===page?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
  </div>`;
  document.getElementById('ft').innerHTML = `<div class="w">
    <div class="top">
      <div><img src="assets/logo.webp" alt="Atglobal Marketing Limited" width="117" height="34"><p style="max-width:36ch">B2B marketing, trade and advisory services connecting UK businesses with partners across Africa.</p></div>
      <div><h4>Company</h4><ul>${links.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
      <div><h4>Get in touch</h4><ul><li>Suite 3.8, Easy Hub<br>Croydon CR0 5PE</li><li><a href="mailto:info@atglobals.co.uk">info@atglobals.co.uk</a></li><li>Monday to Friday, 9:00 to 17:30</li><li><a href="#">Privacy policy</a></li><li><a href="#">Cookie policy</a></li></ul></div>
    </div>
    <div class="legal"><p>Atglobal Marketing Ltd is registered in England and Wales. Company number to be confirmed.</p><p>© 2026 Atglobal Marketing Ltd.</p></div>
  </div>`;
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });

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
