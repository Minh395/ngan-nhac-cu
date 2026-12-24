/* NGÂN: chữ dệt bằng dây đàn ở chân trang */
/* Chân trang: chữ NGÂN dệt bằng dây đàn căng ngang màn hình. Dây gảy thật (mô phỏng sóng chạy trên dây), nên chữ gợn lên rồi lịm dần. */
N.Foot = (() => {
  const box = N.at('day'); if (!box) return; const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); box.append(cv); const g = cv.getContext('2d'), M = 84, STEP = 1/120;
  const NOTE = [79,76,74,71,69,67,64,62,59,57,55,52,50,47,45], C0 = [255,255,255], CA = [236,201,140], CB = [217,150,47], CC = [205,74,34];
  let W = 0, H = 0, d = 1, gap = 10, L = [], still = false, acc = 0, seen = false, vis = false, lx = 0, ly = null, lt = 0;
  const mix = (a, b, k) => a.map((v,i) => v+(b[i]-v)*k);
  function layout() {
    const w = box.clientWidth; if (!w || w === W) return; W = w; d = Math.min(2, devicePixelRatio || 1); const mob = W < 760, pad = Math.max(mob ? 20 : 40, (W-1600)/2), T = W-pad*2;
    const m = document.createElement('canvas'), y = m.getContext('2d', {willReadFrequently:true}); y.font = '400 100px "Abril Fatface"'; const ws = [...'NGÂN'].map(c => y.measureText(c).width/100), sum = ws.reduce((a,b) => a+b), s = Math.min(T/sum*(mob ? .98 : .84), 560);
    gap = Math.max(mob ? 4.4 : 6, s/46); H = Math.round(s*1.02+gap*5); cv.width = W*d; cv.height = H*d; cv.style.height = H+'px';
    m.width = W; m.height = H; y.font = `400 ${s}px "Abril Fatface"`; y.lineWidth = s*.008; const base = H-gap*2.6, sp = (T-sum*s)/3; let x = pad; [...'NGÂN'].forEach((c,i) => { y.fillText(c, x, base); y.strokeText(c, x, base); x += ws[i]*s+sp; });
    const px = y.getImageData(0, 0, W, H).data, n = Math.floor((H-gap)/gap); L = [];
    for (let l = 0; l < n; l++) { // mỗi dây: vị trí, các đoạn dày nằm trong chữ, trạng thái sóng
      const yy = gap*(l+1), row = Math.round(yy)*W, runs = []; let a = -1; for (let i = 0; i <= W; i++) { const on = i < W && px[(row+i)*4+3] > 110; if (on && a < 0) a = i; if (!on && a >= 0) { if (i-a > gap*.5) runs.push([a, i]); a = -1; } }
      const k = l/(n-1); L.push({y:yy, runs, u:new Float32Array(M), v:new Float32Array(M), e:0, hot:false, c: k < .5 ? mix(CA, CB, k*2) : mix(CB, CC, k*2-1)});
    }
    still = false;
  }
  function pluck(l, x, a) { const s = L[l]; if (!s) return; const c = x/W*(M-1); for (let i = 1; i < M-1; i++) s.u[i] += a*Math.exp(-(((i-c)/3.2)**2)); s.e = Math.min(1, s.e+.45+Math.abs(a)/gap*.3); s.hot = true; still = false; }
  function sound(ls, v) { const ns = [...new Set(ls.map(l => NOTE[Math.min(NOTE.length-1, Math.floor(l/L.length*NOTE.length))]))]; ns.slice(0, 9).forEach((m,j) => N.Snd.play('guitar', m, {v, at:N.Snd.now+j*.022})); }
  box.addEventListener('pointermove', e => {
    if (N.reduced) return; const r = cv.getBoundingClientRect(), x = e.clientX-r.left, y = e.clientY-r.top, n = performance.now(); if (ly == null || n-lt > 250) { ly = y; lx = x; lt = n; return; }
    const a = Math.min(ly, y), b = Math.max(ly, y), hit = []; L.forEach((s,l) => { if (s.y > a && s.y <= b) hit.push(l); }); const sp = Math.min(1, Math.hypot(x-lx, y-ly)/70), dir = y > ly ? 1 : -1; if (dir < 0) hit.reverse();
    hit.forEach(l => pluck(l, x, dir*gap*(.7+sp*1.1))); if (hit.length) sound(hit, .26+sp*.24); ly = y; lx = x; lt = n;
  });
  box.addEventListener('pointerleave', () => { ly = null; });
  box.addEventListener('pointerdown', e => { N.Snd.unlock(); const r = cv.getBoundingClientRect(), l = Math.round((e.clientY-r.top)/gap)-1, ls = []; for (let i = -4; i <= 4; i++) if (L[l+i]) { ls.push(l+i); if (!N.reduced) pluck(l+i, e.clientX-r.left, gap*(1.9-Math.abs(i)*.3)); } sound(ls, .5); });
  /* lần đầu thấy: cả dàn dây đang rung rồi lắng xuống thành chữ */
  function wake() { seen = true; if (N.reduced) return; L.forEach((s,l) => { const f = 2+l%5, p = l*1.7; for (let i = 1; i < M-1; i++) { const q = i/(M-1); s.u[i] = Math.sin(Math.PI*q)*Math.sin(q*Math.PI*f+p)*gap*3.4; } s.e = 1; s.hot = true; }); still = false; }
  new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) { N.Snd.load('guitar'); layout(); } }, {rootMargin:'200px'}).observe(box);
  new IntersectionObserver(e => { if (e[0].isIntersecting && !seen && L.length) wake(); }, {threshold:.3}).observe(box);
  addEventListener('resize', layout);
  function tick(dt) {
    if (!vis || !L.length || still) return; acc = Math.min(.05, acc+dt); let live = false;
    while (acc >= STEP) { acc -= STEP; for (const s of L) if (s.hot) { const {u, v} = s; for (let i = 1; i < M-1; i++) v[i] = (v[i]+.34*(u[i-1]+u[i+1]-2*u[i]))*.9885; for (let i = 1; i < M-1; i++) u[i] += v[i]; } }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const dx = W/(M-1), fat = gap*.64;
    for (const s of L) {
      if (s.hot) { s.e *= Math.exp(-dt*.95); let m = 0; for (let i = 0; i < M; i += 2) m = Math.max(m, Math.abs(s.u[i])); if (m < .05 && s.e < .02) { s.hot = false; s.e = 0; s.u.fill(0); s.v.fill(0); } else live = true; }
      const c = s.e ? mix(C0, s.c, Math.min(1, s.e*1.5)).map(Math.round).join() : '255,255,255', at = x => { const q = x/dx, i = Math.min(M-2, q|0), f = q-i; return s.y+s.u[i]+(s.u[i+1]-s.u[i])*f; };
      g.strokeStyle = `rgba(${c},${.26+s.e*.4})`; g.lineWidth = 1; g.beginPath(); if (s.hot) { g.moveTo(0, s.y); for (let i = 1; i < M-1; i++) g.quadraticCurveTo(i*dx, s.y+s.u[i], (i+.5)*dx, s.y+(s.u[i]+s.u[i+1])/2); g.lineTo(W, s.y); } else { g.moveTo(0, s.y); g.lineTo(W, s.y); } g.stroke();
      if (!s.runs.length) continue; g.strokeStyle = `rgb(${c})`; g.lineWidth = fat; g.beginPath();
      for (const [a,b] of s.runs) { g.moveTo(a, at(a)); if (s.hot) for (let x = a+9; x < b; x += 9) g.lineTo(x, at(x)); g.lineTo(b, at(b)); } g.stroke();
    }
    still = !live;
  }
  return {layout, tick};
})();

if (N.Foot) { N.starts.push(N.Foot.layout); N.tasks.push(N.Foot.tick); }
