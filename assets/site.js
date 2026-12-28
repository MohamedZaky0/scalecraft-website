(() => {
  const nav = document.querySelector('.nav'), story = document.querySelector('.story');
  const burger = document.querySelector('.burger');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const staged = () => document.documentElement.classList.contains('stage-on');

  /* menu */
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.getElementById('menu').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width:1021px)').addEventListener('change', () => setMenu(false));

  /* links to a service open that service */
  const openTarget = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; requestAnimationFrame(() => el.scrollIntoView()); }
  };
  addEventListener('hashchange', openTarget);
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) openTarget(); });
  openTarget();

  /* statement: words fill as you scroll */
  const st = document.querySelector('.statement');
  let words = [];
  if (!still) {
    st.innerHTML = st.textContent.split(' ').map((w) => `<span class="off">${w}</span>`).join(' ');
    words = [...st.children];
  }
  const onScroll = () => {
    nav.classList.toggle('solid', staged() ? story.getBoundingClientRect().bottom < 76 : scrollY > 20);
    if (!words.length) return;
    const r = st.getBoundingClientRect(), k = (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3);
    words.forEach((w, i) => w.classList.toggle('off', i / words.length > k));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* one entrance per block */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.rise,.bars').forEach((el) => io.observe(el));
})();
