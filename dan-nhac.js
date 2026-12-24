/* NGÂN: dàn nhạc sáu ô */
/* Dàn nhạc: sáu ô, mỗi ô một cây. Cuộn tới đâu, màu dâng lên ở ô đó và cây đàn vào bài. */
N.Band = (() => {
  const sec = N.at('band'), btn = N.at('band-b'); if (!sec) return; const chu = btn.querySelector('.wp-btn-text') || btn; btn.setAttribute('role', 'button'); btn.tabIndex = 0; btn.style.cursor = 'pointer';
  /* thứ tự trong mảng là thứ tự vào bài; vị trí ô nằm trong index.html */
  const P = [{id:'cello',bank:'cello'},{id:'guitar',bank:'guitar'},{id:'dantranh',bank:'koto'},{id:'piano',bank:'piano'},{id:'drums',bank:'drums'},{id:'violin',bank:'violin'}];
  const BPM = 84, S16 = 60/BPM/4;
  const ev = P.map(() => []), add = (i,s,m,d,v) => ev[i].push([s,m,d*4*S16,v]);
  [[45,52],[41,48],[48,55],[43,50]].forEach(([a,b],q) => { const o = q*16; add(0,o,a,2.6,.75); add(0,o+10,b,1.4,.6); });
  ['Am','F','C','G'].forEach((c,q) => [0,3,4,5,2,4,5,3].forEach((s,j) => add(1,q*16+j*2,N.CHORDS[c][s],1.6,j ? .42 : .6)));
  [[2,76],[3,79],[4,81],[10,79],[12,76],[18,72],[20,74],[22,76],[28,72],[34,79],[35,81],[36,84],[42,81],[44,79],[48,74],[50,76]].forEach(([s,m]) => add(2,s,m,1.5,.5)); [62,64,67,69,71,74,76,79].forEach((m,j) => add(2,56+j,m,1,.42));
  [[57,64,69,72],[53,60,65,69],[55,60,64,72],[55,59,62,71]].forEach((c,q) => { c.forEach(m => { add(3,q*16,m,3,.42); add(3,q*16+11,m,1,.3); }); add(3,q*16+6,c[3]+12,1,.34); });
  for (let s = 0; s < 64; s += 2) add(4,s,'hat',.2,s%4 ? .22 : .34); for (let q = 0; q < 4; q++) { [0,7,10].forEach(s => add(4,q*16+s,'kick',.5,.75)); [4,12].forEach(s => add(4,q*16+s,'snare',.5,.5)); } add(4,0,'crash',2,.35); [60,61,62,63].forEach((s,j) => add(4,s,['tom1','tom1','tom2','tom3'][j],.4,.5));
  [[0,76,2],[8,72,1],[12,74,1],[16,72,2],[24,69,2],[32,67,1],[36,72,1],[40,76,2],[48,74,3],[60,71,1]].forEach(([s,m,d]) => add(5,s,m,d*.96,.62));

  let q = 0, playing = false, want = true, t0 = 0, step = 0, gains = [], out, vis = false; const A = P.map(() => 0), E = P.map(() => 0), mute = P.map(() => false), queue = [];
  P.forEach((p,i) => { p.el = N.at('o-'+p.id); p.el.classList.add('ng-o'); N.at('len-'+p.id).classList.add('ng-len'); p.el.setAttribute('role', 'button'); p.el.tabIndex = 0; p.el.setAttribute('aria-pressed', true); p.el.setAttribute('aria-label', N.PLAY[p.id]?.label || 'Cello'); p.el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.el.click(); } }); p.el.addEventListener('click', e => { e.preventDefault(); mute[i] = !mute[i]; p.el.setAttribute('aria-pressed', !mute[i]); }); });
  function graph() { if (gains.length || !N.Snd.live) return; const c = N.Snd.ctx; out = c.createGain(); out.gain.value = 0; out.connect(N.Snd.dry); const w = c.createGain(); w.gain.value = .5; out.connect(w).connect(N.Snd.conv); gains = P.map(() => { const g = c.createGain(); g.gain.value = 0; g.connect(out); return g; }); }
  function start() { graph(); if (!gains.length) return; playing = true; t0 = N.Snd.now+.12; step = 0; out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(.95, N.Snd.now, .1); }
  function stop() { playing = false; out && out.gain.setTargetAtTime(0, N.Snd.now, .18); }
  btn.addEventListener('click', e => { e.preventDefault(); N.Snd.unlock(); want = !want; if (!N.Snd.live) want = true; ui(); }); const ui = () => { chu.textContent = want ? 'Tạm dừng' : 'Chơi tiếp'; };
  let vt = 0; // đồng hồ hình khi chưa có tiếng
  function tick(dt, t) {
    const r = sec.getBoundingClientRect(); vis = r.top < innerHeight*.45 && r.bottom > innerHeight*.55; if (r.top > innerHeight*1.2 || r.bottom < -100) { if (playing) stop(); return; }
    q = Math.max(0, Math.min(1, -r.top/(r.height-innerHeight)));
    const go = vis && want; if (go && !playing && N.Snd.live) start(); if (!go && playing) stop();
    P.forEach((p,i) => {
      const a = mute[i] ? 0 : Math.max(0, Math.min(1, (q*6.9-i+.1)*1.6)); A[i] += (a-A[i])*Math.min(1, dt*6); E[i] *= Math.exp(-dt*3.2);
      const e = 1-Math.pow(1-A[i], 2), k = N.reduced ? 0 : E[i]*A[i], s = p.el.style; if (Math.abs(e-(p.e ?? -1)) > .001) { s.setProperty('--e', p.e = +e.toFixed(4)); p.el.classList.toggle('sang', e > .34); } if (Math.abs(k-(p.k ?? -1)) > .004) s.setProperty('--k', p.k = +k.toFixed(3));
      const g = 1+(N.reduced ? 0 : .3*Math.sin(Math.PI*Math.min(1, A[i]*1.02))); if (Math.abs(g-(p.g || 1)) > .002) s.setProperty('--g', p.g = +g.toFixed(3));
      if (gains[i]) gains[i].gain.setTargetAtTime(a, N.Snd.now, .12);
    });
    if (playing) { const until = N.Snd.now+.16; while (t0+step*S16 < until) { const s = step%64, at = t0+step*S16; ev.forEach((l,i) => { if (A[i] > .02 && !mute[i]) for (const [es,m,d,v] of l) if (es === s) { N.Snd.play(P[i].bank, m, {v, at, dur: P[i].bank === 'drums' ? 0 : d, out:gains[i]}); queue.push([at, i, v]); } }); step++; } while (queue.length && queue[0][0] <= N.Snd.now) { const [,i,v] = queue.shift(); E[i] = Math.max(E[i], .35+v*.8); } }
    else if (go && !N.Snd.live) { const p = vt; vt = (vt+dt/S16)%64; for (let s = Math.ceil(p); s < p+dt/S16; s++) ev.forEach((l,i) => l.forEach(x => { if (x[0] === s%64) E[i] = Math.max(E[i], .35+x[3]*.8); })); }
  }
  const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { P.forEach(p => N.Snd.load(p.bank)); io.disconnect(); } }, {rootMargin:'150%'}); io.observe(sec);
  return {layout(){}, tick, stop};
})();

if (N.Band) N.tasks.push(N.Band.tick);
