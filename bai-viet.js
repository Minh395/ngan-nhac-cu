/* NGÂN, trang bài viết: vạch đọc, mục lục sáng theo đoạn đang đọc, chép đường dẫn, bài mở đầu không lặp lại trong danh sách */
(() => {
  const mo = document.getElementById('POSTLIST_d13b4d6e'), ds = document.getElementById('POSTLIST_a3ed8aea'), khac = document.getElementById('POSTLIST_b992acf8'), bai = document.querySelector('.ng-bai'), chep = document.querySelector('.ng-chep');
  N.starts.push(() => {
    if (mo && ds) { const an = () => { const a = mo.querySelector('.wipix-topic-title a'); if (!a) return; ds.querySelectorAll('.wipix-topic-item').forEach(c => { const b = c.querySelector('.wipix-topic-title a'); c.classList.toggle('ng-an', !!b && b.href === a.href); }); }; an(); [mo, ds].forEach(x => new MutationObserver(an).observe(x, {childList:true, subtree:true})); }
    if (khac) { const tep = decodeURIComponent(location.pathname.split('/').pop()), an = () => { let n = 0; khac.querySelectorAll('.wipix-topic-item').forEach(c => { const a = c.querySelector('.wipix-topic-title a'), chinh = a && decodeURIComponent(a.href.split('/').pop()) === tep; c.classList.toggle('ng-an', !!chinh || n > 2); if (!chinh) n++; }); }; an(); new MutationObserver(an).observe(khac, {childList:true, subtree:true}); } // đọc thêm: bỏ bài đang xem
    if (chep) { chep.removeAttribute('href'); chep.setAttribute('role', 'button'); chep.tabIndex = 0; const t = chep.querySelector('.wp-btn-text') || chep, cu = t.textContent; chep.addEventListener('click', async e => { e.preventDefault(); try { await navigator.clipboard.writeText(location.origin+location.pathname); t.textContent = 'Đã chép'; } catch { t.textContent = 'Không chép được'; } setTimeout(() => { t.textContent = cu; }, 1600); }); }
    if (!bai) return;
    const bar = document.createElement('div'); bar.className = 'ng-doc'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar); const hs = [...bai.querySelectorAll('h2')], ls = [...document.querySelectorAll('.table-of-content a')];
    ls.forEach((a,i) => a.addEventListener('click', e => { if (!hs[i]) return; e.preventDefault(); e.stopPropagation(); N.scroll(hs[i].getBoundingClientRect().top+scrollY-110, 1.1); }, true));
    N.tasks.push(() => { const r = bai.getBoundingClientRect(); bar.style.transform = `scaleX(${Math.max(0, Math.min(1, (innerHeight*.4-r.top)/r.height))})`; let k = 0; hs.forEach((h,i) => { if (h.getBoundingClientRect().top < innerHeight*.35) k = i; }); ls.forEach((a,i) => { if ((a.getAttribute('aria-current') === 'true') !== (i === k)) a.setAttribute('aria-current', i === k); }); });
  });
})();
