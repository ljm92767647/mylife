/* 01 My Homes — 세 칸 접기/펼치기
   칸마다 따로 펼치고 접을 수 있다(세 칸 동시에 펼치기 가능). Esc를 누르면 모두 접힌다. */
(() => {
  const rows = document.querySelector('.mh-rows');
  if (!rows) return;
  const panels = [...rows.querySelectorAll('.mh-p')];

  function set(p, on) {
    p.classList.toggle('is-open', on);
    p.querySelector('.mh-hd').setAttribute('aria-expanded', String(on));
    const d = p.querySelector('.mh-d');
    if (on) d.removeAttribute('inert'); else d.setAttribute('inert', '');
    rows.classList.toggle('has-open', panels.some(x => x.classList.contains('is-open')));
  }

  // 칸이 펼쳐지는 애니메이션이 끝난 뒤, 실제로 보이는 화면 높이 기준으로 칸 아래 끝까지 내려 준다
  function reveal(p) {
    if (!p.classList.contains('is-open')) return;
    const vh = window.visualViewport ? Math.min(innerHeight, visualViewport.height) : innerHeight;
    const r = p.getBoundingClientRect();
    const gap = 8;
    if (r.top < 0) { scrollTo({ top: scrollY + r.top, behavior: 'smooth' }); return; }
    if (r.bottom > vh - gap) {
      const by = Math.min(r.bottom - vh + gap, r.top);   // 칸 위쪽이 화면 밖으로 나가지 않는 선에서
      scrollTo({ top: scrollY + by, behavior: 'smooth' });
    }
  }
  function revealWhenDone(p) {
    let done = false;
    const go = () => { if (done) return; done = true; p.removeEventListener('transitionend', onEnd); requestAnimationFrame(() => reveal(p)); };
    const onEnd = e => { if (e.target === p && (e.propertyName === 'height' || e.propertyName === 'flex-grow')) go(); };
    p.addEventListener('transitionend', onEnd);
    setTimeout(go, 1000);   // 애니메이션을 끈 기기 등에서 transitionend가 오지 않을 때
  }

  panels.forEach(p => {
    p.querySelector('.mh-hd').addEventListener('click', () => {
      const on = !p.classList.contains('is-open');
      set(p, on);
      // 펼친 칸이 다 커진 뒤, 칸의 맨 아래(03은 도면과 3D 공간 보기 버튼까지)가 보이도록 스크롤
      if (on) revealWhenDone(p);
    });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') panels.forEach(p => set(p, false)); });
  // 접힌 칸 두께 = 처음 화면에서 제목 아래 남은 높이의 1/3 (펼쳐도 그대로 유지)
  const main = rows.closest('.mh');
  const mobile = matchMedia('(max-width: 700px)');
  const top = main.querySelector('.mh-top');
  let lastW = 0, lastH = 0;
  // 접힌 칸 높이 = (화면 높이 - 세 칸 시작 위치) / 3
  // 제목 글꼴이 늦게 바뀌거나 제목 줄 높이가 달라져도 다시 계산해서 아래에 빈 공간이 남지 않게 한다
  function measure(force) {
    const w = innerWidth, h = innerHeight;
    if (!force && mobile.matches && w === lastW) {
      // 모바일 주소창이 접혀 화면이 커졌을 때만, 아무것도 펼치지 않은 첫 화면이면 다시 채운다
      if (!(h > lastH && scrollY < 4 && !rows.classList.contains('has-open'))) return;
    }
    lastW = w; lastH = h;
    const y = rows.getBoundingClientRect().top + scrollY;
    const rh = Math.max(mobile.matches ? 120 : 150, (h - y) / 3);
    main.style.setProperty('--row-h', rh.toFixed(2) + 'px');
  }
  addEventListener('resize', () => measure(false));
  addEventListener('orientationchange', () => setTimeout(() => measure(true), 250));
  addEventListener('pageshow', () => measure(true));
  addEventListener('load', () => measure(true));
  document.fonts?.ready.then(() => measure(true));
  if (top && 'ResizeObserver' in window) {
    let th = 0;
    new ResizeObserver(([e]) => {
      const nh = Math.round(e.contentRect.height);
      if (nh !== th) { th = nh; measure(true); }
    }).observe(top);
  }
  mobile.addEventListener('change', () => measure(true));
  measure(true);
  panels.forEach(p => set(p, false));
})();
