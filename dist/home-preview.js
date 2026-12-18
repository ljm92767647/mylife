/* 01 My Homes — 목록 + 뷰어 전환
   · 가만히 두면 3.7초마다 다음 집으로 (웹·모바일 동일, 기존 모바일과 같은 흐림 전환)
   · 모바일은 사진을 옆으로 밀어서 넘기기
   · 목록·썸네일을 누르면 바로 그 집으로 */
(() => {
  const root = document.querySelector('.mh');
  if (!root) return;
  const slides = [...root.querySelectorAll('.mh-slide')];
  const items = [...root.querySelectorAll('.mh-item')];
  const thumbs = [...root.querySelectorAll('.mh-th')];
  const dots = [...root.querySelectorAll('.mh-dots i')];
  const route = [...root.querySelectorAll('.mh-dot')];
  const badge = root.querySelector('.mh-badge b');
  const stage = root.querySelector('.mh-stage');
  const list = root.querySelector('.mh-list');
  const N = slides.length;
  if (N < 2) return;

  const DELAY = 3700;
  const mobile = matchMedia('(max-width: 700px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer, progress, busy = null, held = false;

  const pad = n => String(n + 1).padStart(2, '0');

  function mark(i) {
    items.forEach((el, k) => {
      el.classList.toggle('is-on', k === i);
      const b = el.querySelector('.mh-row');
      if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    thumbs.forEach((el, k) => el.classList.toggle('is-on', k === i));
    dots.forEach((el, k) => el.classList.toggle('is-on', k === i));
    route.forEach((el, k) => el.classList.toggle('is-on', k === i));
    if (badge) badge.textContent = pad(i);
  }

  function show(i) {
    slides.forEach((s, k) => { s.hidden = k !== i; s.style.removeProperty('transform'); s.style.removeProperty('opacity'); s.style.removeProperty('filter'); });
  }

  // 진행 막대(웹 썸네일)
  function runProgress() {
    progress?.cancel();
    const bar = thumbs[index]?.querySelector('.mh-pg');
    thumbs.forEach(t => { const p = t.querySelector('.mh-pg'); if (p) p.style.width = '0'; });
    if (!bar || !autoOn()) return;
    progress = bar.animate([{ width: '0%' }, { width: '100%' }], { duration: DELAY, easing: 'linear', fill: 'forwards' });
  }

  function autoOn() {
    if (reducedMotion.matches || document.hidden || held) return false;
    if (mobile.matches && scrollY > 0) return false;
    return true;
  }

  function schedule() {
    clearTimeout(timer);
    timer = undefined;
    runProgress();
    if (!autoOn()) return;
    timer = setTimeout(() => go(index + 1, 1, 'auto'), DELAY);
  }

  // kind: 'auto' = 기존 모바일과 같은 흐림 전환 / 'swipe' = 민 방향으로 빠르게 / 'pick' = 선택 즉시
  async function go(target, dir = 1, kind = 'pick', from = 0) {
    const next = (target % N + N) % N;
    if (next === index && kind !== 'swipe') { schedule(); return; }
    if (busy) busy.forEach(a => a.finish());
    clearTimeout(timer);
    const cur = slides[index], inc = slides[next];
    mark(next);
    if (reducedMotion.matches) { index = next; show(index); schedule(); return; }

    const slow = kind === 'auto';
    const shift = kind === 'swipe' ? 90 : 0;
    const outA = cur.animate([
      { opacity: 1, filter: 'blur(0px)', transform: `translateX(${from}px)` },
      { opacity: .08, filter: 'blur(8px)', transform: `translateX(${-dir * shift + from * (shift ? 0 : 1)}px)` }
    ], { duration: slow ? 580 : 380, easing: 'ease-in-out', fill: 'forwards' });
    busy = [outA];
    try { await outA.finished; } catch { return; }
    if (busy?.[0] !== outA) return;
    index = next;
    show(index);
    const inA = inc.animate([
      { opacity: .08, filter: 'blur(8px)', transform: `translateX(${dir * (shift ? 60 : 0)}px)` },
      { opacity: 1, filter: 'blur(0px)', transform: 'translateX(0px)' }
    ], { duration: slow ? 1420 : 760, easing: kind === 'swipe' ? 'cubic-bezier(.2,.7,.2,1)' : 'ease-in-out' });
    busy = [inA];
    inA.finished.catch(() => {}).finally(() => { if (busy?.[0] === inA) busy = null; });
    schedule();
  }

  // 목록·썸네일 선택
  items.forEach((el, k) => el.querySelector('.mh-row').addEventListener('click', () => go(k, k >= index ? 1 : -1)));
  thumbs.forEach((el, k) => el.addEventListener('click', () => go(k, k >= index ? 1 : -1)));

  // 키보드로 목록을 탐색하는 동안에는 자동 전환을 멈춘다
  list.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { held = true; schedule(); } });
  list.addEventListener('focusout', () => { held = false; schedule(); });

  // 모바일 스와이프
  let sx = 0, sy = 0, dx = 0, drag = null, t0 = 0;
  stage.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    sx = e.clientX; sy = e.clientY; dx = 0; drag = 'maybe'; t0 = performance.now();
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (drag === 'maybe') {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      if (Math.abs(my) > Math.abs(mx)) { drag = null; return; }   // 세로 스크롤은 그대로 둔다
      drag = 'x'; held = true; clearTimeout(timer); progress?.cancel();
      if (busy) busy.forEach(a => a.finish());
      try { stage.setPointerCapture(e.pointerId); } catch {}
    }
    dx = mx;
    const s = slides[index];
    s.style.transform = `translateX(${dx * .55}px)`;
    s.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, .35));
  });
  function end() {
    if (drag !== 'x') { drag = null; return; }
    drag = null; held = false;
    const fast = Math.abs(dx) / Math.max(1, performance.now() - t0) > .45;
    if (Math.abs(dx) > 50 || (fast && Math.abs(dx) > 20)) {
      const dir = dx < 0 ? 1 : -1;
      const from = dx * .55;
      const s = slides[index];
      s.style.removeProperty('transform'); s.style.removeProperty('opacity');
      go(index + dir, dir, 'swipe', from);
    } else {
      const s = slides[index];
      s.animate([{ transform: s.style.transform, opacity: s.style.opacity }, { transform: 'translateX(0px)', opacity: 1 }],
        { duration: 260, easing: 'ease-out' });
      s.style.removeProperty('transform'); s.style.removeProperty('opacity');
      schedule();
    }
  }
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);

  // 모바일은 기존처럼 맨 위에 있을 때만 자동 전환
  addEventListener('scroll', () => {
    if (!mobile.matches) return;
    if (scrollY > 0) { if (timer !== undefined) { clearTimeout(timer); timer = undefined; progress?.cancel(); } }
    else if (timer === undefined && !busy) schedule();
  }, { passive: true });
  mobile.addEventListener('change', schedule);
  reducedMotion.addEventListener('change', schedule);
  document.addEventListener('visibilitychange', schedule);

  mark(0); show(0); schedule();
})();
