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
  if (st && !still) {
    st.innerHTML = st.textContent.split(' ').map((w) => `<span class="off">${w}</span>`).join(' ');
    words = [...st.children];
  }
  const onScroll = () => {
    nav.classList.toggle('solid', story && staged() ? story.getBoundingClientRect().bottom < 76 : scrollY > 20);
    if (!words.length) return;
    const r = st.getBoundingClientRect(), k = (innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3);
    words.forEach((w, i) => w.classList.toggle('off', i / words.length > k));
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* system pages: the bar figure and its tabs or calculator */
  const ask = document.querySelector('.ask');
  if (ask) {
    const note = ask.querySelector('.note'), few = ask.querySelector('.few'), many = ask.querySelector('.many');
    const drawFew = (bars) => {
      while (few.children.length > bars.length) few.lastElementChild.remove();
      while (few.children.length < bars.length) few.prepend(few.firstElementChild.cloneNode(true));
      bars.forEach(([l, v, h, k], i) => {
        const li = few.children[i];
        li.className = k; li.style.setProperty('--h', h);
        li.querySelector('b').textContent = v; li.querySelector('span').textContent = l;
      });
    };
    const drawMany = (bars) => bars.forEach(([h, k], i) => { const b = many.children[i]; b.className = k; b.style.setProperty('--h', h); });
    if (ask.dataset.fig === 'calc') {
      const loc = ask.dataset.lang === 'it' ? 'it-IT' : 'en-GB';
      const money = (n) => (n < 0 ? '-' : '') + '€' + Math.abs(n).toLocaleString(loc, { useGrouping: 'always', maximumFractionDigits: 2 });
      const val = (id) => +document.getElementById('c-' + id).value, labels = [...few.querySelectorAll('span')].map((s) => s.textContent);
      const run = () => {
        const sold = val('rate'), v = [sold * val('price'), sold * val('cost'), 100 * val('ship'), 100 * val('ad')];
        v.push(v[0] - v[1] - v[2] - v[3]);
        const top = Math.max(...v.map(Math.abs), 1);
        drawFew(v.map((n, i) => [labels[i], money(Math.round(n)), (Math.abs(n) / top) * 100, i < 4 ? '' : n < 0 ? 'down' : 'up']));
        ask.querySelectorAll('input').forEach((el) => { el.previousElementSibling.textContent = el.dataset.unit === '€' ? money(+el.value) : el.value + '%'; });
      };
      ask.addEventListener('input', run);
      run();
    } else {
      const fig = JSON.parse(ask.querySelector('.fig-data').textContent), tabs = [...ask.querySelectorAll('.tabs button')];
      tabs.forEach((b, i) => b.addEventListener('click', () => {
        tabs.forEach((x) => x.setAttribute('aria-pressed', x === b));
        (fig.kind === 'few' ? drawFew : drawMany)(fig.bars[i]);
        note.textContent = fig.notes[i];
      }));
    }
  }

  /* one entrance per block */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.rise,.bars').forEach((el) => io.observe(el));
})();
