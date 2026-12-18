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

  panels.forEach(p => {
    p.querySelector('.mh-hd').addEventListener('click', () => {
      const on = !p.classList.contains('is-open');
      set(p, on);
      // 펼친 칸이 화면 아래로 밀려나면 보이도록 살짝 스크롤
      if (on) setTimeout(() => {
        const r = p.getBoundingClientRect();
        if (r.bottom > innerHeight + 2 || r.top < 0) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 780);
    });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') panels.forEach(p => set(p, false)); });
  panels.forEach(p => set(p, false));
})();
