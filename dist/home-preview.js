/* 01 My Homes — 세 칸 접기/펼치기
   칸을 누르면 펼쳐지고 나머지는 접힌다. 펼친 칸을 다시 누르거나 Esc를 누르면 모두 접힌다. */
(() => {
  const rows = document.querySelector('.mh-rows');
  if (!rows) return;
  const panels = [...rows.querySelectorAll('.mh-p')];

  function open(target) {
    panels.forEach(p => {
      const on = p === target;
      p.classList.toggle('is-open', on);
      p.querySelector('.mh-hd').setAttribute('aria-expanded', String(on));
      const d = p.querySelector('.mh-d');
      if (on) d.removeAttribute('inert'); else d.setAttribute('inert', '');
    });
    rows.classList.toggle('has-open', !!target);
  }

  panels.forEach(p => {
    p.querySelector('.mh-hd').addEventListener('click', () => open(p.classList.contains('is-open') ? null : p));
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && rows.classList.contains('has-open')) open(null); });
  open(null);
})();
