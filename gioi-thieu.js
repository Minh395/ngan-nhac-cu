/* NGÂN, trang Giới thiệu: bốn bước làm đàn ghim lại và trượt ngang khi cuộn (từ 1000px trở lên) */
(() => {
  const go = document.querySelector('.gt-go'), ray = go && go.querySelector('.gt-ray'); if (!ray) return; let run = 0, x = 0, r0 = 0;
  function size() { const on = innerWidth >= 1000 && !N.reduced; go.classList.toggle('ng-ghim', on); go.style.height = ''; ray.style.transform = ''; run = 0; if (!on) return; run = Math.max(0, ray.scrollWidth-document.documentElement.clientWidth); go.style.setProperty('height', innerHeight+run+'px', 'important'); if (N.lenis) N.lenis.resize(); }
  addEventListener('resize', size); addEventListener('load', size); N.starts.push(size);
  N.tasks.push(dt => { if (!run) return; const r = go.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) return; const p = Math.max(0, Math.min(1, -r.top/(r.height-innerHeight))); x += (p*run-x)*Math.min(1, dt*12); ray.style.transform = `translate3d(${-x}px,0,0)`; });
})();
