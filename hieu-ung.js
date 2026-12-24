/* NGÂN: ảnh lên màu theo con trỏ, tiêu đề và khối hiện dần, ảnh xưởng trôi nhẹ */
(() => {
  const pl = N.at('pl'), anh = N.at('anh'), clamp = v => Math.max(0, Math.min(1, v))*100+'%', cham = matchMedia('(hover:none)').matches;
  const flood = (s, e) => { const r = s.getBoundingClientRect(); s.style.setProperty('--x', clamp((e.clientX-r.left)/r.width)); s.style.setProperty('--y', clamp((e.clientY-r.top)/r.height)); };
  const bind = s => { s.addEventListener('pointerenter', e => flood(s, e)); s.addEventListener('pointerleave', e => flood(s, e)); };
  const lit = cham && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit'); lit.unobserve(e.target); } }), {rootMargin:'-32% 0px -32% 0px'});
  const io = new IntersectionObserver(es => { let i = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--d', (i++%5)*80+'ms'); e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -10% 0px', threshold:.08});
  function card(c) {
    const im = c.querySelector('figure img.img-front, figure img'), fig = c.querySelector('figure'); if (!im || !im.src || /^data:/.test(im.src) || c.dataset.ng === im.src) return; const old = c.querySelector('.ng-mau'); if (old) old.remove(); c.dataset.ng = im.src;
    const m = im.cloneNode(); m.removeAttribute('id'); m.removeAttribute('style'); m.alt = ''; m.setAttribute('aria-hidden', 'true'); m.className = 'ng-mau'; im.after(m); if (!fig.classList.contains('ng-shot')) { fig.classList.add('ng-shot'); bind(fig); if (lit) lit.observe(fig); c.classList.add('ng-hien'); io.observe(c); }
  }
  const scan = () => pl.querySelectorAll('.wipix-product-item').forEach(card);
  N.starts.push(() => {
    if (pl) { scan(); new MutationObserver(scan).observe(pl, {childList:true, subtree:true, attributes:true, attributeFilter:['src']}); }
    if (anh) { anh.classList.add('ng-anh'); bind(anh); if (lit) lit.observe(anh); if (!N.reduced) { const im = [N.at('anh-g'), N.at('anh-m')]; N.tasks.push(() => { const r = anh.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) im.forEach(e => { e.style.transform = `translate3d(0,${((r.top+r.height/2)/innerHeight-.5)*-14}%,0) scale(1.18)`; }); }); } }
    ['shop-t','care-t','book-t','lead'].forEach(k => { const h = N.at(k); if (!h || N.reduced) return; h.classList.add('ng-dong'); h.innerHTML = h.textContent.trim().split(/[ \n]+/).map((w,i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' '); io.observe(h); });
    ['shop-p','shop-b','anh','care-p','viec1','viec2','viec3','viec4','book-p','noi1','noi2','khung'].forEach(k => { const e = N.at(k); if (e) { e.classList.add('ng-hien'); io.observe(e); } });
  });
})();
