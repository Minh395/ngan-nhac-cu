/* NGÂN, các trang con: ảnh đen trắng lên màu theo con trỏ, tiêu đề và khối hiện dần */
(() => {
  const cuoi = h => decodeURIComponent(new URL(h, location.href).pathname.split('/').pop()), noi = [location.pathname, ...[...document.querySelectorAll('.wp-breadcrumb a[href]')].map(a => a.getAttribute('href'))].map(cuoi); document.querySelectorAll('#HEADER .wp-nav-item').forEach(m => { const a = m.matches('a') ? m : m.querySelector('a[href]'), t = a && !a.hash && cuoi(a.href); if (t && noi.includes(t)) { m.classList.add('ng-dang'); a.setAttribute('aria-current', 'page'); } }); // mục menu của trang đang xem
  const all = (s, r = document) => [...r.querySelectorAll(s)], home = N.at('pl'), clamp = v => Math.max(0, Math.min(1, v))*100+'%', cham = matchMedia('(hover:none)').matches;
  const flood = (s, e) => { const r = s.getBoundingClientRect(); s.style.setProperty('--x', clamp((e.clientX-r.left)/r.width)); s.style.setProperty('--y', clamp((e.clientY-r.top)/r.height)); };
  const lit = cham && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit'); lit.unobserve(e.target); } }), {rootMargin:'-32% 0px -32% 0px'});
  const io = new IntersectionObserver(es => { let i = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--d', (i++%5)*80+'ms'); e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px', threshold:.06});
  function anh(fig, vung) { // fig: khung chứa ảnh, vung: vùng nhận con trỏ
    const im = fig.querySelector('img.img-front') || fig.querySelector('img:not(.ng-mau)'); if (!im || !im.src || /^data:|placeholder/.test(im.src) || fig.dataset.ng === im.src) return; const cu = fig.querySelector('.ng-mau'); if (cu) cu.remove(); fig.dataset.ng = im.src;
    const m = im.cloneNode(); m.removeAttribute('id'); m.removeAttribute('style'); m.alt = ''; m.setAttribute('aria-hidden', 'true'); m.className = 'ng-mau'; m.style.objectFit = getComputedStyle(im).objectFit; im.after(m);
    if (!fig.classList.contains('ng-shot')) { fig.classList.add('ng-shot'); if (getComputedStyle(fig).position === 'static') fig.style.position = 'relative'; const v = vung || fig; if (v !== fig) { v.addEventListener('pointerenter', () => fig.classList.add('lit')); v.addEventListener('pointerleave', () => fig.classList.remove('lit')); } v.addEventListener('pointerenter', e => flood(fig, e)); v.addEventListener('pointerleave', e => flood(fig, e)); if (lit) lit.observe(fig); }
  }
  const canh = (el, f) => { f(); new MutationObserver(f).observe(el, {childList:true, subtree:true, attributes:true, attributeFilter:['src']}); };
  N.starts.push(() => {
    all('[id^=PRODUCTLIST],[id^=POSTLIST]').forEach(l => { if (l !== home) canh(l, () => all('.wipix-product-item,.wipix-topic-item', l).forEach(c => { const f = c.querySelector('figure'); if (!f) return; anh(f, c.classList.contains('wipix-topic-item') ? c : null); if (!c.classList.contains('ng-hien')) { c.classList.add('ng-hien'); io.observe(c); } })); });
    all('.ng-xam').forEach(f => canh(f, () => anh(f, f.closest('.gt-mo'))));
    if (!N.reduced) all('.ng-tieu').forEach(h => { h.classList.add('ng-dong'); h.innerHTML = h.textContent.trim().split(/[ \n]+/).map((w,i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' '); io.observe(h); });
    all('.ng-moc').forEach(e => { e.classList.add('ng-hien'); io.observe(e); });
    const loc = document.querySelector('.wipix-product-filter'); if (loc) { const gon = () => all('.wp-collapse__item', loc).forEach(g => { const t = g.querySelector('.wp-collapse__trigger-text'); if (t && !/^(Giá|Hạng đàn)/.test(t.textContent.trim())) g.classList.add('ng-an'); }); gon(); new MutationObserver(gon).observe(loc, {childList:true, subtree:true}); } // bộ lọc: chỉ giữ Giá và Hạng đàn
  });
})();
