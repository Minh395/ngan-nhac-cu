/* NGÂN, trang chi tiết sản phẩm: nghe tiếng đàn theo hạng, vạch cao dần cho bốn hạng, ảnh cận theo sản phẩm */
(() => {
  const hop = document.querySelector('.wp-product-detail-variants'), nghe = document.querySelector('.ng-nghe'), so = document.querySelector('.ng-so'), can = document.querySelector('.ng-can img'); if (!hop && !nghe) return;
  const tep = decodeURIComponent(location.pathname.split('/').pop()), p = N.PRODUCTS.find(p => N.link(p).split('/').pop() === tep), gal = document.querySelector('.wp-product-detail-image-show'), chu = b => b.querySelector('.wp-btn-text') || b, H = N.HANG.ten;
  const nhom = () => [...document.querySelectorAll('.wp-product-detail-variants-group')].find(g => /Hạng đàn/.test(g.textContent)); const nut = () => { const g = nhom(); return g ? [...g.querySelectorAll('label.wp-product-detail-tags')] : []; };
  const ve = () => { const g = nhom(); if (!g || g.classList.contains('ng-hang')) return; g.classList.add('ng-hang'); nut().forEach(l => l.style.setProperty('--h', H.indexOf(l.textContent.trim())+1 || 1)); };
  const hang = () => { const l = nut().find(l => { const i = l.previousElementSibling || l.parentElement.querySelector('input'); return i && i.checked; }); return l ? H.indexOf(l.textContent.trim())+1 || 3 : 3; };
  function keu(h) { N.Snd.unlock(); N.Snd.riff(p.riff, 104, h); if (N.reduced || !gal) return; const im = [...gal.querySelectorAll('.swiper-slide-active img')]; for (const [t] of p.riff[1]) setTimeout(() => im.forEach(i => i.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 -7px',rotate:`${Math.random()*2.4-1.2}deg`,offset:.18},{translate:'0 0',rotate:'0deg'}], {duration:420, easing:'cubic-bezier(.2,.8,.3,1)'})), t*60/104*1000+40); }
  let T = [], tu = 0; const dung = () => { T.forEach(clearTimeout); T = []; if (so) chu(so).textContent = 'Nghe so cả bốn hạng'; };
  const lam = (b, f) => { if (!b) return; b.removeAttribute('href'); b.setAttribute('role', 'button'); b.tabIndex = 0; b.style.cursor = 'pointer'; b.addEventListener('click', e => { e.preventDefault(); f(); }); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); };
  N.starts.push(() => {
    if (hop) { ve(); new MutationObserver(ve).observe(hop, {childList:true, subtree:true}); const mac = () => { const l = nut().find(l => l.textContent.trim() === H[2]); if (l && hang() === 1) { tu = 1; l.click(); tu = 0; } }; setTimeout(mac, 300); } // mở trang ở hạng Cao cấp, đúng giá ghi ở trang chủ
    const khac = document.getElementById('PRODUCTLIST_1b8e641c'); if (khac) { const an = () => { let n = 0; khac.querySelectorAll('.wipix-product-item').forEach(c => { const a = c.querySelector('a[href]'), chinh = a && a.href.split('/').pop() === tep; c.classList.toggle('ng-an', !!chinh || n > 3); if (!chinh) n++; }); }; an(); new MutationObserver(an).observe(khac, {childList:true, subtree:true}); } // danh sách khác: bỏ cây đang xem
    if (can && gal) { const a = () => { const s = [...gal.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate) img')].map(i => i.dataset.src || i.src).filter(x => x && !/^data:|placeholder/.test(x)); if (s.length > 1 && can.src !== s[s.length-1]) can.src = s[s.length-1]; }; a(); new MutationObserver(a).observe(gal, {childList:true, subtree:true, attributes:true, attributeFilter:['src']}); }
    if (!p) { [nghe, so].forEach(b => b && (b.style.display = 'none')); return; }
    N.Snd.load(p.riff[0]); chu(nghe).textContent = 'Nghe tiếng '+p.kind.toLowerCase();
    lam(nghe, () => { dung(); keu(hang()); });
    lam(so, () => { if (T.length) return dung(); chu(so).textContent = 'Dừng so'; const len = Math.max(...p.riff[1].map(x => x[0]))*60/104*1000+1500, cu = hang(); for (let i = 1; i < 5; i++) T.push(setTimeout(() => { const l = nut().find(l => l.textContent.trim() === H[i-1]); if (l) { tu = 1; l.click(); tu = 0; } keu(i); }, (i-1)*len)); T.push(setTimeout(() => { const l = nut().find(l => l.textContent.trim() === H[cu-1]); if (l) { tu = 1; l.click(); tu = 0; } dung(); }, 4*len)); });
    if (hop) hop.addEventListener('click', e => { const l = e.target.closest('label'); if (!l || tu || !nhom() || !nhom().contains(l)) return; dung(); keu(H.indexOf(l.textContent.trim())+1 || 3); });
    const choi = document.querySelector('.ng-choi'); if (choi && !N.PLAY[p.id]) choi.style.display = 'none';
  });
})();
