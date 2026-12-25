/* NGÂN: chữ rung, màn đầu và phòng thử âm */
(() => { const st = N.at('stage'); if (!st) return; st.classList.add('ng'); N.at('nghe').removeAttribute('href'); N.at('nghe').setAttribute('role', 'button'); N.at('nghe').tabIndex = 0;
  st.insertAdjacentHTML('afterbegin', `<canvas class="word" aria-hidden="true"></canvas><div class="zoomer"></div>`); st.insertAdjacentHTML('beforeend', `<div class="room" id="thu-am-phong" data-lenis-ignore inert>
      <img class="bg on" data-r="home" src="${N.BASE}img/phong/home.webp" alt=""><img class="bg" data-r="studio" src="${N.BASE}img/phong/studio.webp" alt=""><img class="bg" data-r="hall" src="${N.BASE}img/phong/hall.webp" alt=""><img class="bg" data-r="church" src="${N.BASE}img/phong/church.webp" alt="">
      <div class="big-note" aria-live="off"></div>
      <div class="room-area"></div>
      <h2 class="sr">Phòng thử âm</h2>
      <div class="room-list" role="group" aria-label="Chọn nhạc cụ"></div>
      <div class="chon">
        <div class="muc"><div class="tones" role="group" aria-label="Chọn âm sắc"></div></div>
        <div class="muc"><div class="hang-ds" role="group" aria-label="Chọn hạng đàn"></div><span class="hang-ten"></span><button type="button" class="hang-so" title="Nghe so cả bốn hạng" aria-label="Nghe so cả bốn hạng"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path class="phat" d="M7 4.5v15l12.5-7.5z"/><path class="dung" d="M6 6h12v12H6z"/></svg></button></div>
      </div>
      <p class="room-hint"></p>
      <div class="slot" role="group" aria-label="Nốt và hợp âm"></div>
      <div class="keys" hidden></div>
      <div class="songs" hidden data-lenis-prevent>
        <div class="song-top"><h3>Bản nhạc</h3><button type="button" class="song-close">Đóng</button></div>
        <div class="song-opt"><button type="button" class="song-band" aria-pressed="true">Có đệm theo</button><div class="song-speed" role="group" aria-label="Tốc độ"><button type="button" data-d="-0.1" aria-label="Chậm hơn">−</button><output>100%</output><button type="button" data-d="0.1" aria-label="Nhanh hơn">+</button></div></div>
        <ul class="song-rows"></ul>
      </div>
      <div class="room-bar">
        <div class="room-act">
          <button type="button" class="btn line room-demo" aria-expanded="false">Chọn bản nhạc</button><button type="button" class="song-stop" hidden>Dừng</button><button type="button" class="rec"></button><button type="button" class="rec-clear" hidden>Xoá</button>
          <div class="muc phong-chon"><div class="room-places" role="group" aria-label="Chọn căn phòng"><button type="button" data-r="home" title="Phòng khách" aria-label="Phòng khách" aria-pressed="true"><img src="${N.BASE}img/home.webp" alt=""></button><button type="button" data-r="studio" title="Phòng thu" aria-label="Phòng thu" aria-pressed="false"><img src="${N.BASE}img/studio.webp" alt=""></button><button type="button" data-r="hall" title="Nhà hát" aria-label="Nhà hát" aria-pressed="false"><img src="${N.BASE}img/hall.webp" alt=""></button><button type="button" data-r="church" title="Nhà thờ" aria-label="Nhà thờ" aria-pressed="false"><img src="${N.BASE}img/church.webp" alt=""></button></div><span class="phong-ten">Phòng khách</span></div>
          <div class="room-buy"></div>
        </div>
        <div class="tape" hidden><i></i></div>
      </div>
    </div>`);
})();
/* Các bản nhạc trong phòng thử. Giai điệu đã hết bản quyền, trừ nhóm 'kiem' là khúc tự soạn.
   mel: "Nốt:độ dài" tính bằng phách, bỏ độ dài thì lấy như nốt trước, R là nghỉ.
   ch: "Hợp âm:số phách". st: kiểu đệm (co là đệm quãng năm trống cho nhạc cổ Á Đông). nhom:'tau' là nhóm Trung Hoa. Thêm bài mới: chép một mục và sửa. */
N.SONGS = (() => {
  const elise1 = 'E5:.25 D#5 E5 B4 D5 C5 A4:.5 R:.25 C4 E4 A4 B4:.5 R:.25 E4 G#4 B4 C5:.5 R:.25 E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4:.5 R:.25 C4 E4 A4 B4:.5 R:.25 E4 C5 B4 ';
  const ode = 'F#4:1 F#4 G4 A4 A4 G4 F#4 E4 D4 D4 E4 F#4 ', turk = 'B4:.25 A4 G#4 A4 C5:.5 R D5:.25 C5 B4 C5 E5:.5 R F5:.25 E5 D#5 E5 B5 A5 G#5 A5 B5 A5 G#5 A5 ';
  const swan = 'F#5:2 B4:.5 C#5 D5 E5 F#5:1.5 D5:.5 F#5:1.5 D5:.5 F#5:1.5 B4:.5 D5 B4 G4 D5 ', spr = 'G#5:.5 G#5 G#5 F#5:.25 E5 B5:1.5 B5:.25 A5 ', sil = 'G4:1.5 A4:.5 G4:1 E4:3 ';
  const gr = 'C5:1 D5:.5 E5:.75 F5:.25 E5:.5 D5:1 B4:.5 G4:.75 A4:.25 B4:.5 ', gr2 = 'C5:.75 B4:.25 A4:.5 G#4:.75 F#4:.25 G#4:.5 ', jin = 'E5:1 E5 E5:2 E5:1 E5 E5:2 E5:1 G5 C5:1.5 D5:.5 E5:4 F5:1 F5 F5:1.5 F5:.5 F5:1 E5 E5 E5:.5 E5 ';
  return [
  /* Nhạc cổ Trung Hoa: giai điệu dân gian, đưa về giọng Sol để rơi đúng dây buông của đàn tranh */
  {id:'moli',nhom:'tau',name:'Hoa nhài',by:'Dân ca Giang Tô',bpm:78,st:'co',mel:'B4:1 B4:.5 D5 E5 G5 G5 E5 D5:1 D5:.5 E5 D5:2 B4:1 B4:.5 D5 E5 G5 G5 E5 D5:1 D5:.5 E5 D5:2 D5:1 D5 D5 B4:.5 D5 E5:1 E5 D5:2 B4:1 A4:.5 B4 D5:1 B4:.5 A4 G4:1 G4:.5 A4 G4:2 B4:.5 A4 G4 B4 A4:1.5 B4:.5 D5:1 E5:.5 G5 D5:2 A4:1 B4:.5 D5 A4 B4 G4 E4 D4:2 E4:1 G4 A4:1.5 B4:.5 G4 A4 G4 E4 D4:4',
   ch:'G:4 G:4 G:4 G:4 G:4 Em:4 G:4 G:4 D:4 G:4 D:4 Em:4 Am:4 D:4'},
  {id:'zizhu',nhom:'tau',name:'Điệu trúc tía',by:'Dân ca Giang Nam',bpm:84,st:'co',mel:'D4:.75 E4:.25 G4:.5 A4 E4 D4 B3:1 D4:.5 A3 B3 D4 D4 G3:1.5 B3:.5 D4 B3 D4 A3:.25 B3 A3 G3 G3:1 G3:.5 D3:1.5 A4:.5 A4:.25 G4 E4 D4 B3:.5 D4:2 B3:.375 D4:.125 B3:.25 D4 E4 D4 E4 G4 D4:2 D4:.75 E4:.25 G4:.5 A4 E4 D4 D4:.25 B3 A3:.5 D4 A3 B3 D4 D4 G3:1.5 G3:.75 E3:.25 D4:.5 D4:.25 B3 A3 B3 A3 G3 A3:1 B3:.5 B3:.25 D4 D4:.5 E3 G3:.75 A3:.25 F#3 E3 D3:.5 E3:2 G3:.75 E3:.25 D4:.5 D4:.25 B3 A3 B3 A3 G3 A3:1 E4:.5 G4 E4:.25 G4:.75 A4:1 G4:.5 G4:.25 D4 E4:.5 A4 A4:.25 G4 E4:.5 D4:2',
   ch:'G:2 Em:2 D:2 G:2 G:2 G:2 G:2 Am:2 D:2 G:2 D:2 G:2 Am:2 D:2 G:2 G:2 Am:2 Em:2 G:2 Em:2 G:2 Am:2 Em:2 D:2 Am:2 D:2'},
  {id:'manh',nhom:'tau',name:'Nàng Mạnh Khương',by:'Dân ca Giang Tô',bpm:58,st:'co',mel:'G4:.25 E4 G4:1 A4:.5 B4:.25 D5 B4 A4 B4:1 D5:.5 E5:.25 D5 B4 A4 B4 G4 A4:2 D5:.5 D5 B4:.375 D5:.125 B4:.25 A4 G4 E4 G4 A4 B4:.75 D5:.25 A4 B4 A4 G4 E4 D4 E4 G4 D4:2 E4:.25 G4 D4 E4 G4:1 A4:.25 B4 G4 A4 B4:1 D5:.5 B4:.25 A4 G4:.375 A4:.125 B4:.25 D5 A4 G4 E4:1.5 E4:.25 G4 A4 B4 G4 A4 F#4 E4 D4 B3 D4 E4 G4:.75 B4:.25 A4 B4 A4 G4 E4 D4 G4 E4 D4:2 G4:.25 E4 G4:1 A4:.5 B4:.25 D5 B4 A4 B4:1 D5:.5 E5:.25 D5 B4 A4 B4 G4 A4:2 D5:.5 D5 B4:.375 D5:.125 B4:.25 A4 G4 E4 G4 A4 B4:.75 D5:.25 A4 B4 A4 G4 E4 D4 E4 G4 D4:2 E4:.25 G4 D4 E4 G4:1 A4:.25 B4 G4 A4 B4:1 D5:.5 B4:.25 A4 G4:.375 A4:.125 B4:.25 D5 A4 G4 E4:1.5 E4:.25 G4 A4 B4 G4 A4 F#4 E4 D4 B3 D4 E4 G4:.75 B4:.25 A4 B4 A4 G4 E4 D4 G4 E4 D4:2',
   ch:'G:2 Em:2 G:2 Am:2 D:2 G:2 Am:2 D:2 G:2 Em:2 G:2 Am:2 Em:2 G:2 Am:2 D:2 G:2 Em:2 G:2 Am:2 D:2 G:2 Am:2 D:2 G:2 Em:2 G:2 Am:2 Em:2 G:2 Am:2 D:2'},
  {id:'hebao',nhom:'tau',name:'Thêu túi thơm',by:'Dân ca Sơn Tây',bpm:66,st:'co',mel:'A4:.5 A4 G4:.25 A4 B4 D5 A4:1 G4:.5 E4 D5 B4:.25 A4 A4:.5 E4 D4:.75 C#4:.25 D4:1 E4:.5 A4:1 D5:.5 A4:1 E4:.75 D4:.25 E4:.5 G4 E4 D4:.25 B3 A3:2 A4:.5 A4 G4:.25 A4 B4 D5 A4:1 G4:.5 E4 D5 B4:.25 A4 A4:.5 E4 D4:.75 C#4:.25 D4:1 E4:.5 A4:1 D5:.5 A4:1 E4:.75 D4:.25 E4:.5 G4 E4 D4:.25 B3 A3:2',
   ch:'D:2 Am:2 D:2 G:2 Am:2 Am:2 Em:2 Am:2 D:2 Am:2 D:2 G:2 Am:2 Am:2 Em:2 Am:2'},
  {id:'hoaco',nhom:'tau',name:'Trống hoa Phượng Dương',by:'Dân ca An Huy',bpm:112,st:'co',mel:'E5:1 E5:.5 D5 B4:2 E5:1 E5:.5 D5 B4:2 B4:1.5 D5:.5 E5:1 G5 E5:.5 D5 B4 G4 A4:2 G4:1.5 A4:.5 B4:1 D5 B4 A4:.5 G4 A4:2 E5:1 E5:.5 D5 B4 D5 E5 G5 E5 D5 B4:1 A4:2 E5:1.5 D5:.5 E5:1 G5 A5 G5:.5 E5 D5:2 E5:1.5 D5:.5 B4:1 G5 E5 D5:.5 B4 A4:2 G4:1.5 A4:.5 B4:1 D5 B4 A4:.5 G4 A4:2 E5:1 E5:.5 D5 B4 D5 E5 G5 E5 D5 B4:1 A4:2',
   ch:'Em:4 Em:4 Em:4 Am:4 G:4 Am:4 Em:4 Am:4 Em:4 D:4 Em:4 Am:4 G:4 Am:4 Em:4 Am:4'},
  {id:'baicai',nhom:'tau',name:'Cải trắng nhỏ',by:'Dân ca Hà Bắc',bpm:66,st:'co',mel:'D5:1 B4 B4 A4:2 D5:1 D5:.5 B4 B4 A4 G4:2 G4:1 B4 A4 E4:2 A4:1 G4 F#4:.5 E4 D4:2 E4:1 G4:.5 E4 D4:2 E4:.5 A4 G4 E4 D4:2 D5:1 B4 B4 A4:2 D5:1 D5:.5 B4 B4 A4 G4:2 G4:1 B4 A4 E4:2 A4:1 G4 F#4:.5 E4 D4:2 E4:1 G4:.5 E4 D4:2 E4:.5 A4 G4 E4 D4:2',
   ch:'G:3 D:2 G:3 G:2 G:2 Am:1 Em:2 Am:1 Em:2 D:2 Em:2 D:2 Em:2 D:2 G:3 D:2 G:3 G:2 G:2 Am:1 Em:2 Am:1 Em:2 D:2 Em:2 D:2 Em:2 D:2'},
  /* Phong vị kiếm hiệp: giai điệu tự soạn cho NGÂN, không lấy từ phim nào. phi: đệm vó ngựa */
  {id:'voyngua',nhom:'kiem',name:'Vó ngựa ải Bắc',by:'Kiếm hiệp, phi nhanh',bpm:138,st:'phi',mel:'E4:1 G4:.5 A4 B4:2 D5:.5 B4 A4:1 B4:2 E5:1.5 D5:.5 B4:1 A4 G4:.5 A4 B4 G4 E4:2 E4:1 G4:.5 A4 B4:2 D5:.5 E5 G5:1 E5:2 D5:1 B4:.5 D5 A4:1 G4:.5 A4 E4:4 G5:1.5 E5:.5 D5:1 E5 B4 D5:.5 E5 D5:2 A4:1 B4:.5 D5 E5:1 G5 A5:.5 G5 E5:1 D5:2 G5:.5 E5 D5 B4 A4:1 B4 G4:.5 A4 B4:1 D5:2 E5:.5 D5 B4 A4 G4:1 A4:.5 G4 E4:4 E4:1 G4:.5 A4 B4:2 D5:.5 E5 G5:1 E5:2 D5:1 B4:.5 D5 A4:1 G4:.5 A4 E4:4',
   ch:'Em:4 G:4 Em:4 Em:4 Em:4 Em:4 D:4 Em:4 Em:4 G:4 Am:4 D:4 G:4 D:4 Em:4 Em:4 Em:4 Em:4 D:4 Em:4'},
  {id:'tikiem',nhom:'kiem',name:'Tỉ kiếm đỉnh mây',by:'Kiếm hiệp, dồn dập',bpm:152,st:'phi',mel:'A4:.5 A4 D5:1 A4:.5 G4 E4:1 A4:.5 A4 D5 E5 D5:2 E5:.5 E5 G5:1 E5:.5 D5 B4:1 D5:.5 B4 A4 G4 A4:2 A4:.25 B4 D5 B4 A4:.5 G4 E4 G4 A4:1 D5:.25 E5 G5 E5 D5:.5 B4 A4 B4 D5:1 E5 A5 G5:.5 E5 D5:1 E5:4 G5:.5 E5 G5 A5 E5:2 D5:.5 B4 D5 E5 B4:2 A4:.5 G4 A4 B4 D5 E5 D5 B4 A4:4 A4:.5 A4 D5:1 A4:.5 G4 E4:1 A4:.5 A4 D5 E5 D5:2 E5:.5 E5 G5:1 E5:.5 D5 B4:1 D5:.5 B4 A4 G4 A4:2 A4:.25 B4 D5 B4 A4:.5 G4 E4 G4 A4:1 D5:.25 E5 G5 E5 D5:.5 B4 A4 B4 D5:1 E5 A5 G5:.5 E5 D5:1 E5:4 G5:.5 E5 G5 A5 E5:2 D5:.5 B4 D5 E5 B4:2 A4:.5 G4 A4 B4 D5 E5 D5 B4 A4:4',
   ch:'Am:4 D:4 Em:4 Am:4 Am:4 D:4 Am:4 Em:4 Em:4 G:4 D:4 Am:4 Am:4 D:4 Em:4 Am:4 Am:4 D:4 Am:4 Em:4 Em:4 G:4 D:4 Am:4'},
  {id:'traquan',nhom:'kiem',name:'Trà quán đêm mưa',by:'Kiếm hiệp, tĩnh lặng',bpm:62,st:'co',mel:'B4:1.5 A4:.5 G4:1 A4 E4:3 G4:.5 A4 B4:1 D5 B4:.5 A4 G4:1 A4:4 D5:1.5 E5:.5 D5:1 B4 G4 B4:.5 A4 E4:2 G4:.5 A4 B4:1 A4:.5 G4 D4:1 E4:4 E5:1.5 G5:.5 E5:1 D5 B4:3 A4:.5 B4 D5:1 B4:.5 A4 G4:1 E4 A4:4 B4:1 E5 D5:.5 B4 A4:1 G4:1.5 A4:.5 B4:2 A4:.5 G4 E4:1 D4 G4 E4:4',
   ch:'Em:4 Em:4 G:4 Am:4 G:4 Em:4 G:4 Em:4 Em:4 Em:4 G:4 Am:4 Em:4 G:4 Am:4 Em:4'},
  {id:'tubiet',nhom:'kiem',name:'Từ biệt giang hồ',by:'Kiếm hiệp, man mác',bpm:72,st:'co',mel:'D4:1 G4 A4:.5 B4 D5:1 B4:3 A4:1 G4 A4:.5 B4 E5:1.5 D5:.5 D5:4 E5:1 G5 E5:.5 D5 B4:1 D5:2 B4:1 A4 G4:1.5 B4:.5 A4:1 E4 G4:4 G5:1.5 E5:.5 D5:1 B4 E5:3 D5:1 B4 D5:.5 B4 A4:1 G4 A4:4 D4:1 G4 A4:.5 B4 D5:1 E5:2 D5:1 B4 A4 B4:.5 A4 E4:1 A4 G4:4',
   ch:'G:4 G:4 Em:4 D:4 C:4 G:4 Am:4 G:4 G:4 C:4 G:4 D:4 G:4 C:4 Am:4 G:4'},
  {id:'elise',name:'Für Elise',by:'Beethoven',bpm:66,st:'elise',mel:'E5:.25 D#5 '+elise1+'A4:.5 R:.25 B4 C5 D5 E5:.75 G4:.25 F5 E5 D5:.75 F4:.25 E5 D5 C5:.75 E4:.25 D5 C5 B4:.5 R:.25 E4 E5 R R E5 E6 R:.5 D#5:.25 E5 R:.5 D#5:.25 E5 D#5 '+elise1+'A4:1.5',
   ch:'-:.5 -:1.5 Am:1.5 E:1.5 Am:1.5 -:1.5 Am:1.5 E:1.5 Am:1.5 C:1.5 G:1.5 Am:1.5 E:1.5 -:3 -:1.5 Am:1.5 E:1.5 Am:1.5 -:1.5 Am:1.5 E:1.5 Am:1.5'},
  {id:'canon',name:'Canon in D',by:'Pachelbel',bpm:62,st:'arp',mel:'F#5:2 E5 D5 C#5 B4 A4 B4 C#5 D5:1 F#5 A5 G5 F#5 D5 F#5 E5 D5 B4 D5 A5 G5 B5 A5 G5 A5:.5 F#5:.25 G5 A5:.5 F#5:.25 G5 A5 A4 B4 C#5 D5 E5 F#5 G5 F#5:.5 D5:.25 E5 F#5:.5 F#4:.25 G4 A4 B4 A4 G4 A4 F#4 G4 A4 G4:.5 B4:.25 A4 G4:.5 F#4:.25 E4 F#4 E4 D4 E4 F#4 G4 A4 B4 G4:.5 B4:.25 A4 B4:.5 C#5:.25 D5 A4 B4 C#5 D5 E5 F#5 G5 A5 F#5:3',
   ch:'D:2 A:2 Bm:2 F#m:2 G:2 D:2 G:2 A:2 '.repeat(3)+'D:3'},
  {id:'ode',name:'Khúc hoan ca',by:'Beethoven',bpm:126,st:'march',mel:ode+'F#4:1.5 E4:.5 E4:2 '+ode+'E4:1.5 D4:.5 D4:2 E4:1 E4 F#4 D4 E4 F#4:.5 G4 F#4:1 D4 E4 F#4:.5 G4 F#4:1 E4 D4 E4 A3:2 '+ode+'E4:1.5 D4:.5 D4:2',
   ch:'D:4 A:4 D:4 D:2 A:2 D:4 A:4 D:4 A:2 D:2 A:4 A:2 D:2 A:2 Bm:2 E:2 A:2 D:4 A:4 D:4 A:2 D:2'},
  {id:'spring',name:'Mùa xuân',by:'Vivaldi, Bốn mùa',bpm:104,st:'march',mel:'E5:.5 '+spr+spr+'G#5:.5 A5:.25 B5 A5:.5 G#5 F#5 D#5 B4 E5 '+spr+spr+'G#5:.5 A5:.25 B5 A5:.5 G#5 F#5 D#5 B4 E5 '+'B5:.5 A5:.25 G#5 A5:.5 B5 C#6 B5:1 E5:.5 '.repeat(2)+'C#6:.5 B5 A5 G#5 F#5:.25 E5 F#5:1.5 E5:2',
   ch:'-:.5 E:4 E:4 E:2 B:2 E:4 E:4 E:2 B:2 E:2 A:1 E:1 E:2 A:1 E:1 A:2 B:2 E:2'},
  {id:'swan',name:'Hồ thiên nga',by:'Tchaikovsky',bpm:80,st:'arp',mel:swan+'B4:2.5 E5:.5 D5 C#5 '+swan+'B4:4',ch:'Bm:4 Bm:4 G:4 Bm:2 F#:2 Bm:4 Bm:4 G:4 Bm:4'},
  {id:'turk',name:'Hành khúc Thổ Nhĩ Kỳ',by:'Mozart',bpm:126,st:'march',mel:(turk+'C6:1 A5:.5 C6 B5 A5 G5 A5 B5 A5 G5 A5 B5 A5 G5 F#5 E5:1 ').repeat(2)+'E5:.5 F5 G5 G5 A5:.25 G5 F5 E5 D5:1 E5:.5 F5 G5 G5 A5:.25 G5 F5 E5 D5:1 C5:.5 D5 E5 E5 F5:.25 E5 D5 C5 B4:1 C5:.5 D5 E5 E5 F5:.25 E5 D5 C5 B4:1 '+turk+'C6:1 A5:.5 B5 C6 B5 A5 G#5 A5 E5 F5 D5 C5:1 B4 A4:2',
   ch:'-:1 Am:2 Am:2 Am:2 Am:2 Em:2 Em:2 B:2 Em:2 Am:2 Am:2 Am:2 Am:2 Em:2 Em:2 B:2 Em:2 C:2 G:2 C:2 G:2 Am:2 E:2 Am:2 E:2 Am:2 Am:2 Am:2 F:2 Am:1 E:1 Am:1 Dm:1 Am:1 E:1 Am:2'},
  {id:'green',name:'Greensleeves',by:'Dân ca Anh',bpm:92,st:'six',mel:'A4:.5 '+gr+'C5:1 A4:.5 A4:.75 G#4:.25 A4:.5 B4:1 G#4:.5 E4:1 A4:.5 '+gr+gr2+'A4:1.5 A4 '+'G5:1.5 G5:.75 F#5:.25 E5:.5 D5:1 B4:.5 G4:.75 A4:.25 B4:.5 C5:1 A4:.5 A4:.75 G#4:.25 A4:.5 B4:1 G#4:.5 E4:1.5 G5:1.5 G5:.75 F#5:.25 E5:.5 D5:1 B4:.5 G4:.75 A4:.25 B4:.5 '+gr2+'A4:3',
   ch:'-:.5 Am:3 G:3 Am:3 E:3 Am:3 G:3 Am:1.5 E:1.5 Am:3 C:3 G:3 Am:3 E:3 C:3 G:3 Am:1.5 E:1.5 Am:3'},
  {id:'saints',name:'When the Saints',by:'Nhạc jazz New Orleans',bpm:176,st:'swing',mel:'R:1 C4 E4 F4 G4:4 R:1 C4 E4 F4 G4:4 R:1 C4 E4 F4 G4:2 E4 C4 E4 D4:4 R:1 E4 E4 D4 C4:3 C4:1 E4:2 G4 G4:1 F4:3 R:2 E4:1 F4 G4:2 E4 C4 D4 C4:4',
   ch:'C:4 C:4 C:4 C:4 C:4 C:4 C:4 G:4 C:4 C:4 C:4 F:4 F:4 C:4 G:4 C:4'},
  {id:'grace',name:'Amazing Grace',by:'Thánh ca Mỹ',bpm:84,st:'waltz',mel:'D4:1 G4:2 B4:.5 G4 B4:2 A4:1 G4:2 E4:1 D4:2 D4:1 G4:2 B4:.5 G4 B4:2 A4:1 D5:5 B4:1 D5:2 B4:.5 G4 B4:2 A4:1 G4:2 E4:1 D4:2 D4:1 G4:2 B4:.5 G4 B4:2 A4:1 G4:3',
   ch:'-:1 G:3 G:3 C:3 G:3 G:3 Em:3 D:3 D:3 G:3 G:3 C:3 G:3 Em:3 D:3 G:3'},
  {id:'silent',name:'Đêm thánh vô cùng',by:'Gruber',bpm:92,st:'waltz',mel:sil+sil+'D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 '+('A4:2 A4:1 C5:1.5 B4:.5 A4:1 '+sil).repeat(2)+'D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5 C5:1 G4 E4 G4:1.5 F4:.5 D4:1 C4:3',
   ch:'C:6 C:6 G:6 C:6 F:6 C:6 F:6 C:6 G:6 C:6 C:3 G:3 C:3'},
  {id:'jingle',name:'Jingle Bells',by:'Pierpont',bpm:196,st:'swing',mel:jin+'E5:1 D5 D5 E5 D5:2 G5 '+jin+'G5:1 G5 F5 D5 C5:4',ch:'C:4 C:4 C:4 C:4 F:4 C:4 D:4 G:4 C:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4'},
  {id:'auld',name:'Auld Lang Syne',by:'Dân ca Scotland',bpm:100,st:'march',mel:'C4:1 F4:1.5 F4:.5 F4:1 A4 G4:1.5 F4:.5 G4:1 A4 F4:1.5 F4:.5 A4:1 C5 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4 G4:1.5 F4:.5 G4:1 A4 F4:1.5 D4:.5 D4:1 C4 F4:3 D5:1 C5:1.5 A4:.5 A4:1 F4 G4:1.5 F4:.5 G4:1 D5 C5:1.5 A4:.5 A4:1 C5 D5:3 D5:1 C5:1.5 A4:.5 A4:1 F4 G4:1.5 F4:.5 G4:1 A4 F4:1.5 D4:.5 D4:1 C4 F4:3',
   ch:'-:1 F:4 C:4 F:4 Bb:4 F:4 C:4 Bb:2 C:2 F:4 F:4 C:4 F:4 Bb:4 F:4 C:4 Bb:2 C:2 F:3'}
  ];
})();

/* Âm sắc của từng nhạc cụ: [bộ mẫu, tên] */
N.TONES = {
  guitar:[['guitar','Dây thép'],['nylon','Dây nylon'],['elec','Điện sạch'],['drive','Điện vỡ tiếng']],
  violin:[['violin','Violin'],['pizz','Búng dây'],['cello','Cello'],['strings','Dàn dây']],
  sax:[['sax','Saxophone'],['trumpet','Trumpet'],['clarinet','Clarinet'],['flute','Sáo tây']],
  piano:[['piano','Đại dương cầm'],['epiano','Piano điện'],['organ','Đàn ống'],['musicbox','Hộp nhạc']],
  drums:[['drums','Trống jazz'],['linn','Điện tử 80'],['cr78','Máy trống cổ'],['bongos','Bongo']],
  dantranh:[['koto','Đàn tranh'],['nguyet','Đàn nguyệt'],['dulcimer','Tam thập lục'],['harp','Đàn hạc']]
};

/* Soạn một bài cho từng nhạc cụ, kèm phần đệm. Trả về [{t, m, d, v, me, bank}] theo phách. */
N.arrange = (song, id, band) => {
  const PC = {C:0,D:2,E:4,F:5,G:7,A:9,B:11}, pc = s => (PC[s[0]]+(s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0)+12)%12, ev = [];
  const read = (s, f) => { let t = 0, d = 1; for (const w of s.trim().split(/\s+/)) { const [n,l] = w.split(':'); if (l) d = +l; f(n, t, d); t += d; } return t; };
  const mel = [], total = read(song.mel, (n,t,d) => { if (n !== 'R') mel.push([t, pc(n)+12*(+n.slice(-1)+1), d]); }), ch = [];
  read(song.ch, (n,t,d) => { if (n !== '-') { const q = /^[A-G][#b]?/.exec(n)[0]; ch.push([t, pc(q), /m$/.test(n), d]); } });
  const mid = mel.map(x => x[1]).sort((a,b) => a-b)[mel.length>>1], hi = Math.max(...mel.map(x => x[1])), lo = Math.min(...mel.map(x => x[1]));
  const [aim,top,bot] = {violin:[76,91,55],sax:[67,82,49],piano:[74,96,60],guitar:[69,83,55],dantranh:[71,90,50],drums:[72,88,55]}[id]; let sh = Math.round((aim-mid)/12)*12; while (hi+sh > top) sh -= 12; while (lo+sh < bot && hi+sh+12 <= top) sh += 12;
  const near = (p, base) => base+((p-base)%12+12)%12, put = (o, t, m, d, v) => ev.push({t, m, d, v, ...o}), ME = {me:true}, swing = song.st === 'swing';
  const comp = (o, base, v) => ch.forEach(([t,p,min,d]) => {
    const r = near(p, base), T = [r, r+7, r+12, r+(min ? 15 : 16), r+19], c = [T[2],T[3],T[1]+12];
    if (song.st === 'co') { const q = song.bpm < 90 ? .5 : 1, O = [r, r+7, r+12, r+19, r+12, r+7, r+12, r+7]; for (let i = 0; i*q < d-.01; i++) put(o, t+i*q, O[i%8], q*1.8, i ? v*.72 : v); }
    else if (song.st === 'phi') for (let i = 0; i < d; i++) [[0,r],[.5,r],[.75,r+7]].forEach(([k,m],j) => put(o, t+i+k, i%4 === 3 && j ? m+12 : m, .4, j ? v*.75 : v*1.1)); // nhịp vó ngựa
    else if (song.st === 'elise') [0,1,2].forEach(i => put(o, t+i*.25, T[i], .7, v));
    else if (song.st === 'arp') for (let i = 0; i*.5 < d; i++) put(o, t+i*.5, T[[0,1,2,3,2,1,2,3][i%8]], .9, i ? v*.8 : v);
    else if (song.st === 'six') for (let i = 0; i*.5 < d; i++) put(o, t+i*.5, T[[0,1,2,3,2,1][i%6]], .7, i%3 ? v*.75 : v);
    else for (let i = 0; i < d; i++) { const b = song.st === 'waltz' ? i%3 === 0 : i%2 === 0; if (b) put(o, t+i, i%4 === 2 && song.st !== 'waltz' ? T[1] : r, .9, v); else c.slice(0, 2).forEach(m => put(o, t+i, m, .55, v*.62)); }
  });
  const groove = (o, v) => { const S = song.st; for (let i = 0; i < total-.01; i += .5) { const b = Math.round(i*2), on = b%2 === 0, q = b>>1; const H = (k,x) => put(o, swing && !on ? i+.16 : i, k, 0, x*v);
      if (S === 'waltz' || S === 'six') { const n = S === 'six' ? b%6 : on ? (q%3)*2 : -1; if (n === 0) H('kick', .8); else if (S === 'six' ? n === 3 : n > 0) H('snare', .35); if (S === 'six' || on) H('hat', .35); }
      else if (S === 'phi') { if (on) { H(q%4 === 0 ? 'kick' : q%2 ? 'tom3' : 'tom2', q%4 === 0 ? .9 : .6); put(o, i+.5, 'tom3', 0, .4*v); put(o, i+.75, 'tom3', 0, .5*v); } if (b%32 === 0 && i) H('crash', .4); }
      else if (S === 'arp' || S === 'elise' || S === 'co') { if (on) H(q%2 ? 'snare' : 'kick', q%2 ? .35 : .65); H('ride', on ? .35 : .22); }
      else { if (on) { H(q%2 ? 'snare' : 'kick', q%2 ? .6 : .85); } if (swing) { if (on || q%2) H('ride', on ? .5 : .32); } else H('hat', on ? .45 : .28); } }
    for (let t = 16; t < total; t += 16) ['tom1','tom1','tom2','tom3'].forEach((k,j) => put(o, t-1+j*.25, k, 0, .6*v)); if (v > .6) { put(o, 0, 'crash', 0, .5*v); put(o, total-Math.min(2, mel[mel.length-1][2]), 'crash', 0, .8*v); } };

  const phi = song.st === 'phi', co = song.st === 'co' || phi, dem = phi ? 'nguyet' : 'dulcimer';
  if (id !== 'drums') mel.forEach(([t,m,d]) => put(ME, t, m+sh, d*.97, .86)); else { groove(ME, 1); const lead = swing || song.st === 'march' ? 'trumpet' : co ? 'koto' : 'piano'; mel.forEach(([t,m,d]) => put({bank:lead}, t, m+sh, d*.95, .6)); comp({bank: co ? dem : 'piano'}, co ? 48 : 41, .34); }
  if (id === 'piano') comp(ME, 41, .5);
  if (id === 'guitar') ch.forEach(([t,p,min,d]) => { put(ME, t, near(p, 40), Math.min(3, d), .55); if (d >= 1.5) put(ME, t+d/2, near(p+7, 47), d/2, .32); });
  if (id === 'dantranh') ch.forEach(([t,p]) => { put(ME, t, near(p, 50), 2, .42); put(ME, t+.06, near(p+7, 50), 2, .3); });
  if (id === 'dantranh' && co) { // ngón đàn tranh: song thanh ở nốt dài, vuốt vài dây dẫn vào câu sau, vuốt lên để kết
    const Z = N.ZITHER, day = m => Z.reduce((a,z,i) => Math.abs(z-m) < Math.abs(Z[a]-m) ? i : a, 0);
    mel.forEach(([t,m,d],i) => { if (d < 1.9) return; if (phi) for (let q = .25; q < d-.6; q += .25) put(ME, t+q, m+sh, .24, .42+.1*(q%1 === 0)); if (m+sh-12 >= 50) put(ME, t, m+sh-12, d, .5); const nx = mel[i+1]; if (nx) { const k = day(nx[1]+sh); for (let j = 5; j > 0; j--) if (Z[k+j]) put(ME, nx[0]-j*.13, Z[k+j], .5, .34); } else for (let j = 0; j < 12; j++) put(ME, t+Math.min(1, d/2)+j*.1, Z[5+j], 1, .3); });
  }
  if (band || id === 'drums') { if (id !== 'piano' && id !== 'drums') comp({bank: co ? dem : 'piano'}, co ? 48 : 41, co ? .34 : .3); if (phi) ch.forEach(([t,p,,d]) => { put({bank:'strings'}, t, near(p, 55), d*.98, .2); put({bank:'strings'}, t, near(p+7, 55), d*.98, .16); }); if (co && id !== 'drums') mel.forEach(([t,m,d]) => { if (t >= total/2) put({bank:'flute'}, t, m+sh < 60 ? m+sh+12 : m+sh, d*.96, .26); }); if (id !== 'violin' || true) ch.forEach(([t,p,,d]) => { for (let i = 0; i < d; i += 4) put({bank:'cello'}, t+i, near(p, 36), Math.min(4, d-i)*.95, .42); }); if (id !== 'drums' && (swing || phi || song.st === 'march')) groove({bank:'drums'}, .34); }
  return {ev: ev.sort((a,b) => a.t-b.t), total};
};

/* Chữ NGÂN là ô cửa nhìn vào một tấm ảnh nằm phía sau. Chữ rung theo tiếng đàn, tấm ảnh đứng yên trên màn hình. Có tiếng thì ảnh lên màu. */
N.Word = class {
  /* ảnh nền nằm ở img/nen/<mã>.webp (đen trắng) và <mã>-m.webp (màu). [tâm dọc 0 đến 1, độ tối khi đen trắng, độ tối khi có màu] */
  static BG = {guitar:[.5,.3,.05], violin:[.42,.12,0], sax:[.45,.15,0], piano:[.62,.15,0], drums:[.98,.25,0], dantranh:[.98,.35,.08]};
  constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.imgs = {}; this.mix = 1; this.view = [0, 0, 1]; }
  img(src) { return this.imgs[src] || (this.imgs[src] = new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; })); }
  xam(i) { const k = Math.min(1, 1800/i.width), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = i.width*k; c.height = i.height*k; g.drawImage(i, 0, 0, c.width, c.height); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); return c; } // bản đen trắng của ảnh thay trong WiPix
  /* rows: [{t:'NGÂ', x, y}], s: cỡ chữ, W/H: kích thước vùng vẽ */
  layout(rows, s, W, H) {
    const d = this.d = Math.min(1.5, devicePixelRatio || 1); this.s = s; this.W = W; this.H = H; this.cv.width = W*d; this.cv.height = H*d; this.cv.style.width = W+'px'; this.cv.style.height = H+'px';
    const m = this.mask = document.createElement('canvas'), y = m.getContext('2d'); m.width = this.cv.width; m.height = this.cv.height; y.scale(d, d); y.font = `400 ${s}px "Abril Fatface"`; y.fillStyle = '#1b1b1b'; for (const r of rows) y.fillText(r.t, r.x, r.y);
    this.still = false;
  }
  async show(id) {
    const b = N.Word.BG[id], src = N.BASE+'img/nen/'+id, moi = N.anh('kho-nen-'+id, 'nen-'+id+'-m'), g0 = moi && await this.img(moi), n = {b, g:g0 ? this.xam(g0) : await this.img(src+'.webp'), c:null}; this.prev = this.now; this.now = n; this.mix = this.prev ? 0 : 1; this.still = false;
    n.c = g0 || await this.img(src+'-m.webp');
  }
  /* Vị trí của khung chữ trên màn hình (dời ngang, dời dọc, phóng), để tấm ảnh bù lại và đứng yên. */
  at(x, y, k) { const v = this.view; if (Math.abs(v[0]-x)+Math.abs(v[1]-y) > .15 || v[2] !== k) { this.view = [x, y, k]; this.still = false; } }
  /* Chữ uốn như một sợi dây: hai đầu (đỉnh chữ và chân chữ) đứng yên, giữa thân lắc nhẹ. SWAY là biên độ tối đa, tính theo cỡ chữ. */
  tick(dt, t, level, color) {
    if (!this.now || !this.mask) return; if (this.mix < 1) this.mix = Math.min(1, this.mix+dt*1.8);
    const SWAY = .021, l = this.l = (this.l || 0)+(level-(this.l || 0))*Math.min(1, dt*(level > (this.l || 0) ? 5 : 1.8)), c = this.c = (this.c || 0)+(Math.min(1, color)-(this.c || 0))*Math.min(1, dt*6);
    const quiet = l < .006 || N.reduced, rest = quiet && c < .01 && this.mix === 1; if (rest && this.still) return; this.still = rest;
    const g = this.g, w = this.cv.width, h = this.cv.height, d = this.d, A = l*SWAY*this.s*d, st = d > 1 ? 2 : 1; g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h);
    if (quiet) g.drawImage(this.mask, 0, 0);
    else for (let y = 0; y < h; y += st) { const u = y/h, dx = A*Math.sin(Math.PI*u)*(Math.sin(u*8.2-t*5.2)+.35*Math.sin(u*15+t*7.4)); g.drawImage(this.mask, 0, y, w, st, dx, y, w, st); }
    g.globalCompositeOperation = 'source-atop'; const [vx, vy, k] = this.view, cx = this.W/2, cy = this.H/2; g.setTransform(d/k, 0, 0, d/k, (cx-(cx+vx)/k)*d, (cy-(cy+vy)/k)*d);
    const lay = (im, b, a, dark) => { if (!im || a <= .01) return; const z = Math.max(this.W/im.width, this.H*1.3/im.height), iw = im.width*z, ih = im.height*z, x = (this.W-iw)/2, y = (this.H-ih)*b[0]; g.globalAlpha = a; g.drawImage(im, x, y, iw, ih); g.globalAlpha = a*dark; g.fillStyle = '#101010'; g.fillRect(x, y, iw, ih); };
    if (this.mix < 1 && this.prev) lay(this.prev.g, this.prev.b, 1, this.prev.b[1]); lay(this.now.g, this.now.b, this.mix, this.now.b[1]); lay(this.now.c, this.now.b, c*this.mix, this.now.b[2]);
  }
};

/* Phòng thử âm: chơi sáu nhạc cụ, đổi phòng, thu vòng lặp nhiều lớp. */
N.Room = (() => {
  const S0 = N.at('stage'); if (!S0) return; const $ = s => S0.querySelector(s), room = $('.room'), area = $('.room-area'), slot = $('.slot'), big = $('.big-note'), list = $('.room-list'), hintEl = $('.room-hint'), buy = $('.room-buy');
  const insts = {}; let id = 'guitar', inst, W, H, on = 0, active = false, made = '';
  list.innerHTML = N.ORDER.map(i => `<button type="button" data-i="${i}">${N.PLAY[i].label}</button>`).join('');
  const KEYS = {drums:{a:'kick',s:'snare',d:'hat',f:'tom1',g:'tom2',h:'tom3',j:'crash',k:'ride'}, piano:{a:60,w:61,s:62,e:63,d:64,f:65,t:66,g:67,y:68,h:69,u:70,j:71,k:72,o:73,l:74}, violin:{a:69,s:71,d:73,f:74,g:76,h:78,j:79,k:81}, sax:{a:60,s:62,d:64,f:65,g:67,h:69,j:71,k:72}, dantranh:{a:2,s:3,d:4,f:5,g:6,h:7,j:8,k:9,l:10}, guitar:{a:0,s:1,d:2,f:3,g:4,h:5}};
  let ring, dem = 0; let sayT; const say = (t, giu) => { hintEl.textContent = t; hintEl.classList.remove('an'); dem = giu ? -999 : 0; clearTimeout(sayT); sayT = setTimeout(() => hintEl.classList.add('an'), 6000); }; // lời nhắc hiện vài giây rồi mờ
  const label = s => { if (big.textContent !== s) { big.textContent = s; big.style.setProperty('--k', Math.min(1, 3.7/Math.max(1, s.length))); } };
  function note(ev) {
    if (ev.off) { Rec.off(ev); return; }
    if (++dem === 6 && !Song.on) hintEl.classList.add('an'); Rec.add(ev); const s = ev.id === 'guitar' && ev.chord ? ev.chord : N.noteName(ev.m); label(s); ring = 1; lit(ev.id === 'piano' || ev.id === 'drums' ? ev.m : ev.id === 'guitar' ? null : ev.m);
  }
  function lit(m) { if (m == null) return; const b = slot.querySelector(`[data-m="${m}"]`) || $(`.keys [data-m="${m}"]`); if (b) { b.classList.add('on'); clearTimeout(b.t); b.t = setTimeout(() => b.classList.remove('on'), 180); } }
  function layout() {
    W = area.clientWidth; H = area.clientHeight; if (!inst || !W) return; const m = innerWidth < 760, [w,h] = N.SIZE[id], r = h/w, c = W*.5; // đàn luôn nằm giữa phòng
    if (id === 'guitar') m ? inst.place(W*.47, H*.65-6, H*1.3) : inst.place(c, H*.5, Math.min(W*.68, H*2), -90);
    else if (id === 'violin') m ? inst.place(c, H*.5, H*.94) : inst.place(c, H*.5, Math.min(W*.58, H*1.06), -90);
    else if (id === 'dantranh') m ? inst.place(c, H*.5, H*.98*r, -90) : inst.place(c, H*.5, Math.min(W*.72, H*2.3)*r);
    else if (id === 'sax') inst.place(c, H*.5, H*.96);
    else if (id === 'piano') { const hh = m ? H*.46 : H*.55; inst.place(c, hh*.5+H*.05, Math.min(hh, W*.95*r)); }
    else inst.place(c, H*.5, Math.min(H*.96, W*(m ? .98 : .6)*r));
    keys();
  }
  function keys() { // phím đàn piano
    const k = $('.keys'); k.hidden = id !== 'piano'; if (k.hidden) return; const m = innerWidth < 760, a = m ? 60 : 48, b = m ? 76 : 84, tag = a+'-'+b; if (made === tag) return; made = tag; let h = '', n = 0; const wh = []; for (let i = a; i <= b; i++) if (![1,3,6,8,10].includes(i%12)) wh.push(i);
    const u = 100/wh.length; for (let i = a; i <= b; i++) { const bl = [1,3,6,8,10].includes(i%12); if (bl) h += `<button type="button" tabindex="-1" class="bk" data-m="${i}" style="left:${n*u-u*.31}%;width:${u*.62}%" aria-label="${N.noteName(i)}"></button>`; else { h += `<button type="button" tabindex="-1" class="wk" data-m="${i}" style="left:${n*u}%;width:${u}%" aria-label="${N.noteName(i)}"></button>`; n++; } } k.innerHTML = h;
  }
  function buildSlot() {
    const b = (t, a) => `<button type="button" ${a}>${t}</button>`;
    slot.innerHTML = id === 'guitar' ? Object.keys(N.CHORDS).map(c => b(c, `data-c="${c}"`)).join('') : id === 'drums' ? [['kick','Kick'],['snare','Snare'],['hat','Hi-hat'],['tom1','Tom 1'],['tom2','Tom 2'],['tom3','Floor'],['crash','Crash'],['ride','Ride']].map(([k,t]) => b(t, `data-m="${k}"`)).join('')
      : id === 'dantranh' ? b('Vuốt xuống', 'data-g="1"')+b('Vuốt lên', 'data-g="-1"')+b('Láy', 'data-g="0"') : id === 'piano' ? b('Đô trưởng', 'data-p="48,55,60,64"')+b('La thứ', 'data-p="45,52,60,64"')+b('Fa trưởng', 'data-p="41,53,60,65"')+b('Sol trưởng', 'data-p="43,55,59,62"')
      : Object.values(KEYS[id]).map(m => b(N.noteName(m), `data-m="${m}" data-h`)).join('');
    if (id === 'guitar') mark();
  }
  const mark = () => slot.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === inst.chord));
  function set(n, quiet) {
    if (n === id && inst) return; if (inst) inst.release(); const old = inst; id = n; inst = insts[n] || (insts[n] = new N.Inst(n, note)); N.Snd.load(inst.bank); area.append(inst.el); layout(); buildSlot();
    list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i === n)); { const sb = list.querySelector('[aria-pressed=true]'); if (sb && list.scrollWidth > list.clientWidth) list.scrollTo({left:sb.offsetLeft-(list.clientWidth-sb.offsetWidth)/2, behavior:N.reduced ? 'auto' : 'smooth'}); } stopSo(); buildTones(); drawHang(); Song.bang(); if (Song.on) Song.again(); else say(hintFor()); big.textContent = '';
    if (!N.reduced && !quiet && old) { old.up(); old.el.animate([{opacity:1,translate:'0 0'},{opacity:0,translate:'-12vw 0'}], {duration:420, easing:'cubic-bezier(.6,0,.8,.2)'}).onfinish = () => { if (old !== inst) old.el.remove(); }; inst.el.animate([{opacity:0,translate:'16vw 0'},{opacity:1,translate:'0 0'}], {duration:850, delay:180, easing:'cubic-bezier(.16,1,.3,1)', fill:'backwards'}); }
    else if (old) old.el.remove();
  }
  /* Bản nhạc: đàn đúng giai điệu bằng nhạc cụ đang chọn. Đổi nhạc cụ hoặc âm sắc giữa chừng, bài vẫn chạy tiếp. */
  const demoB = $('.room-demo'), stopB = $('.song-stop'), panel = $('.songs'), rows = $('.song-rows'), speedO = $('.song-speed output');
  const Song = (() => {
    let cur = null, arr = null, i = 0, t0 = 0, band = true, speed = 1, token = 0; const now = () => N.Snd.live ? N.Snd.now : performance.now()/1000, spb = () => 60/cur.bpm/speed;
    let tau = null; const nhom = (t, a) => `<li class="nhom">${t}</li>` + a.map(s => `<li><button type="button" data-s="${s.id}"><b>${s.name}</b><span>${s.by}</span><i></i></button></li>`).join('');
    function bang() { const d = id === 'dantranh'; if (d === tau) return; tau = d; const a = nhom('Nhạc cổ Trung Hoa', N.SONGS.filter(s => s.nhom === 'tau')), k = nhom('Ngân tự sáng tác', N.SONGS.filter(s => s.nhom === 'kiem')), b = nhom('Cổ điển và dân ca Âu Mỹ', N.SONGS.filter(s => !s.nhom)); rows.innerHTML = d ? a+k+b : b+a+k; rows.scrollTop = 0; } // chọn đàn tranh thì nhạc cổ Trung Hoa lên đầu
    const ui = () => { rows.querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', !!cur && b.dataset.s === cur.id); b.style.setProperty('--p', 0); }); stopB.hidden = !cur; demoB.textContent = cur ? cur.name : 'Chọn bản nhạc'; say(cur ? '' : hintFor()); };
    function from(beat) { const my = ++token; arr = N.arrange(cur, id, band); i = arr.ev.findIndex(e => e.t >= beat-.001); if (i < 0) i = arr.ev.length; const banks = new Set([inst.bank, ...arr.ev.map(e => e.bank).filter(Boolean)]); t0 = 0; Promise.all([...banks].map(N.Snd.load)).then(() => { if (my === token && cur) t0 = now()+.12-beat*spb(); }); }
    const beat = () => t0 ? Math.max(0, (now()-t0)/spb()) : 0;
    return {
      bang, get on() { return !!cur; }, play(sid) { stopSo(); N.Snd.unlock(); cur = N.SONGS.find(s => s.id === sid); from(0); ui(); },
      stop() { token++; if (!cur) return; cur = null; arr = null; ui(); }, again() { if (cur) { from(beat()); ui(); } },
      toggleBand() { band = !band; this.again(); return band; }, setSpeed(d) { const b = cur ? beat() : 0; speed = Math.round(Math.max(.5, Math.min(1.5, speed+d))*10)/10; if (cur && t0) t0 = now()-b*spb(); return speed; },
      tick() {
        if (!cur || !t0) return; const n = now(), q = spb();
        while (i < arr.ev.length && t0+arr.ev[i].t*q < n+.13) { const e = arr.ev[i++], at = t0+e.t*q, d = Math.max(.07, e.d*q), bank = e.me ? inst.bank : e.bank, kit = N.Snd.isKit(bank);
          N.Snd.play(bank, e.m, {v:e.v, at, dur: kit ? 0 : d, hang: e.me ? inst.hang : 0}); if (e.me) setTimeout(() => { if (!cur || !inst) return; inst.show(e.m, d, e.v); if (kit ? e.v > .55 : e.v > .6) { label(N.noteName(e.m)); ring = 1; } lit(e.m); }, Math.max(0, (at-n)*1000)); }
        const p = beat()/arr.total, b = rows.querySelector('[aria-pressed=true]'); if (b) b.style.setProperty('--p', Math.min(1, p)); if (beat() > arr.total+1.5) this.stop();
      }
    };
  })();
  const stopDemo = () => Song.stop(), hintFor = () => !inst ? '' : matchMedia('(pointer:coarse)').matches ? inst.c.hint.split('. ')[0].replace(/\.?$/, '.') : inst.c.hint;
  const openSongs = v => { panel.hidden = !v; room.classList.toggle('open', v); demoB.setAttribute('aria-expanded', v); if (v && !N.reduced) panel.animate([{transform:innerWidth < 760 ? 'translateY(40px)' : 'translateX(-60px)',opacity:0},{transform:'none',opacity:1}], {duration:480, easing:'cubic-bezier(.16,1,.3,1)'}); };
  demoB.addEventListener('click', () => openSongs(panel.hidden)); stopB.addEventListener('click', () => Song.stop());
  rows.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.getAttribute('aria-pressed') === 'true') return Song.stop(); Song.play(b.dataset.s); if (innerWidth < 760) openSongs(false); });
  $('.song-band').addEventListener('click', e => e.currentTarget.setAttribute('aria-pressed', Song.toggleBand()));
  $('.song-speed').addEventListener('click', e => { const b = e.target.closest('button'); if (b) speedO.textContent = Math.round(Song.setSpeed(+b.dataset.d)*100)+'%'; });
  $('.song-close').addEventListener('click', e => { openSongs(false); if (!e.detail) demoB.focus(); });
  room.addEventListener('click', e => { const b = e.detail && e.target.closest('button'); if (b) b.blur(); }); // bấm chuột xong thì nhả nút, để phím đàn không làm hiện khung viền
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { openSongs(false); demoB.focus(); } });

  /* Âm sắc */
  const tones = $('.tones');
  function buildTones() { tones.innerHTML = N.TONES[id].map(([b,t]) => `<button type="button" data-b="${b}" aria-pressed="${b === inst.bank}">${t}</button>`).join(''); }
  tones.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stopSo(); N.Snd.unlock(); inst.release(); inst.bank = b.dataset.b; buildTones(); drawHang(); const me = inst; N.Snd.load(inst.bank).then(() => { if (!Song.on && me === inst && !N.Snd.muted) sample(); }); });
  function sample() { if (id === 'guitar') inst.strum(inst.chord); else if (inst.z) ['kick','snare','tom1'].forEach((k,i) => setTimeout(() => inst.hit(k, .85, null, false), i*170)); else if (id === 'dantranh') [5,7,8,10].forEach((k,i) => setTimeout(() => inst.hit(k, .8, null, false), i*110)); else if (id === 'piano') [60,64,67,72].forEach((m,i) => setTimeout(() => inst.hit(m, .7, [.5,.4], false), i*110)); else { inst.sustain(74, [.5,.5], 2); setTimeout(() => inst.release(), 650); } }

  /* Hạng đàn: cùng một nhạc cụ, bốn mức chất lượng. Đổi hạng lúc bài đang chạy thì bài đổi tiếng ngay. */
  const hang = $('.hang-ds'), so = $('.hang-so'), hTen = $('.hang-ten'), soNut = v => { so.classList.toggle('on', v); so.title = v ? 'Dừng' : 'Nghe so cả bốn hạng'; so.setAttribute('aria-label', so.title); }; let soT = [], soCu = 0;
  hang.innerHTML = N.HANG.ten.map((t,i) => `<button type="button" data-h="${i+1}" aria-label="${t}"><i></i></button>`).join('');
  function drawHang() {
    const h = inst.hang, q = N.byId(id), H = N.HANG, b = inst.bank; hang.querySelectorAll('button').forEach(x => { const k = +x.dataset.h; x.setAttribute('aria-pressed', k === h); x.classList.toggle('day', k <= h); x.title = `${H.ten[k-1]}: ${H.go[b][k-1]}`; }); hTen.textContent = H.ten[h-1];
    buy.innerHTML = `<span><b>${q.name}, ${H.ten[h-1]}</b>${N.vnd(H.gia(id, h))}</span><a class="btn light" href="${N.link(q)}">Xem cây đàn</a>`;
  }
  function setHang(h) { inst.release(); inst.hang = h; drawHang(); const H = N.HANG, b = inst.bank; say(H.nghe[H.ho[b]][h-1], true); } // lời tả tiếng hiện ở dòng nhắc phía trên
  function stopSo() { if (!soCu) return; soT.forEach(clearTimeout); soT = []; if (inst) { inst.hang = soCu; inst.release(); } soCu = 0; hang.classList.remove('so'); soNut(false); hintEl.classList.add('an'); if (inst) drawHang(); }
  function playSo() { // cùng một câu nhạc, lần lượt từ hạng 1 đến hạng 4
    N.Snd.unlock(); Song.stop(); const me = inst; soCu = inst.hang; hang.classList.add('so'); soNut(true);
    N.Snd.load(inst.bank).then(() => { if (!soCu || me !== inst) return; const ev = N.byId(id).riff[1].filter(n => n[0] <= 3), b = .4, kit = N.Snd.isKit(inst.bank), len = 3*b+1.25;
      for (let h = 1; h < 5; h++) { soT.push(setTimeout(() => setHang(h), (h-1)*len*1000)); for (const [t,m,d] of ev) soT.push(setTimeout(() => { const s = Math.min(d*b, 1.1); N.Snd.play(inst.bank, m, {v:.8, dur: kit ? 0 : t >= 3 ? 1 : s, hang:h}); inst.show(m, s, .8); lit(m); }, ((h-1)*len+t*b)*1000+60)); }
      soT.push(setTimeout(stopSo, 4*len*1000)); });
  }
  hang.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stopSo(); N.Snd.unlock(); setHang(+b.dataset.h); const me = inst; N.Snd.load(inst.bank).then(() => { if (!Song.on && me === inst && !N.Snd.muted) sample(); }); });
  so.addEventListener('click', () => soCu ? stopSo() : playSo());

  /* Thu vòng lặp */
  const Rec = (() => {
    const b = $('.rec'), clr = $('.rec-clear'), tape = $('.tape'), head = $('.tape i'); let mode = 'idle', t0 = 0, len = 0, layer = null, layers = [], next = 0, open = {};
    const face = () => { b.textContent = {idle:'Thu vòng lặp',first:'Khép vòng',loop:'Thu chồng lớp',over:'Ngừng thu'}[mode]; b.classList.toggle('on', mode === 'first' || mode === 'over'); clr.hidden = mode === 'idle' || mode === 'first'; tape.hidden = mode === 'idle'; };
    const now = () => N.Snd.live ? N.Snd.now : performance.now()/1000;
    b.addEventListener('click', () => { N.Snd.unlock(); if (mode === 'idle') { mode = 'first'; t0 = now(); layer = []; layers = [layer]; } else if (mode === 'first') { len = Math.max(1, now()-t0); if (!layer.length) { mode = 'idle'; return face(); } mode = 'loop'; next = now(); t0 = now(); layer = null; } else if (mode === 'loop') { mode = 'over'; layer = []; layers.push(layer); } else { mode = 'loop'; layer = null; } face(); draw(); });
    clr.addEventListener('click', () => { mode = 'idle'; layers = []; layer = null; tape.querySelectorAll('u').forEach(u => u.remove()); face(); });
    function draw() { tape.querySelectorAll('u').forEach(u => u.remove()); const L = mode === 'first' ? Math.max(8, now()-t0) : len; layers.forEach((l,i) => l.forEach(e => { const u = document.createElement('u'); u.style.cssText = `left:${e.t/L*100}%;top:${10+N.ORDER.indexOf(e.id)*14}%;width:${Math.max(.5, (e.dur || .05)/L*100)}%`; tape.append(u); })); }
    function add(ev) { if (!layer || ev.loop) return; const e = {t: mode === 'first' ? now()-t0 : (now()-t0)%len, id:ev.id, bank:ev.bank, hang:ev.hang, m:ev.m, k:ev.k, v:ev.v, at:now()}; if (ev.hold) { e.dur = .2; open[ev.id] = e; } layer.push(e); draw(); }
    function off(ev) { const e = open[ev.id]; if (e) { e.dur = Math.max(.12, now()-e.at-.02); delete open[ev.id]; } }
    function tick() {
      if (mode === 'idle') return; const n = now(); if (mode === 'first') { head.style.left = Math.min(100, (n-t0)/Math.max(8, n-t0)*100)+'%'; return; }
      const from = next, to = n+.12; for (const l of layers) for (const e of l) { const c = Math.ceil((from-t0-e.t)/len-1e-6), at = t0+e.t+Math.max(0, c)*len; if (at >= from && at < to && (!e.at || at-e.at > .3)) { N.Snd.play(e.bank, e.m, {v:e.v*.9, at, dur:e.dur, hang:e.hang}); setTimeout(() => { if (inst && e.id === id) inst.fx(e.k, e.v); }, (at-n)*1000); } } next = to; head.style.left = ((n-t0)%len)/len*100+'%';
    }
    face(); return {add, off, tick};
  })();

  /* Điều khiển */
  const pos = e => { const r = area.getBoundingClientRect(); return inst.local(e.clientX-r.left, e.clientY-r.top); }; let pr = false;
  area.addEventListener('pointerdown', e => { if (!inst || e.target.closest('button')) return; N.Snd.unlock(); if (inst.down(pos(e))) { pr = true; try { area.setPointerCapture(e.pointerId); } catch {} if (e.pointerType === 'mouse') e.preventDefault(); } });
  area.addEventListener('pointermove', e => { if (inst) inst.move(pos(e), pr); });
  area.addEventListener('pointerleave', () => inst && !pr && inst.leave());
  for (const v of ['pointerup','pointercancel']) addEventListener(v, () => { if (pr) { pr = false; inst.up(); } if (holdB) { holdB = null; inst.release(); } });
  let holdB = null, keyDown = false;
  slot.addEventListener('pointerdown', e => { const b = e.target.closest('[data-h]'); if (b) { N.Snd.unlock(); holdB = b; inst.sustain(+b.dataset.m, [.5,.5], 2); e.preventDefault(); } });
  slot.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.c) { inst.strum(d.c); mark(); label(d.c); } else if (d.h != null) { if (e.detail === 0) { inst.sustain(+d.m, [.5,.5], 2); setTimeout(() => inst.release(), 500); } } else if (d.m) inst.hit(d.m, .9); else if (d.p) d.p.split(',').forEach((m,i) => setTimeout(() => inst.hit(+m, .7, [.5,.4]), i*28)); else if (d.g) { const g = +d.g; (g ? [...Array(15).keys()].map(i => g > 0 ? 15-i : i+1) : [8,9,8,9,8,7,5]).forEach((k,i) => setTimeout(() => inst.hit(k, .6), i*(g ? 45 : 85))); } });
  const kb = $('.keys'); let kd = false; const kHit = e => { const b = document.elementFromPoint(e.clientX, e.clientY); if (b && b.dataset.m && b.parentNode === kb && b !== kb.l) { kb.l = b; inst.hit(+b.dataset.m, .8, [.5,.4]); } };
  kb.addEventListener('pointerdown', e => { N.Snd.unlock(); kd = true; kb.l = null; kHit(e); e.preventDefault(); try { e.target.releasePointerCapture(e.pointerId); } catch {} }); kb.addEventListener('pointermove', e => kd && kHit(e)); addEventListener('pointerup', () => { kd = false; });
  let heldKey = null;
  addEventListener('keydown', e => { if (!active || !inst || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,select,textarea,dialog')) return; const k = e.key.toLowerCase(); if (id === 'guitar' && k >= '1' && k <= '6') { inst.strum(Object.keys(N.CHORDS)[k-1]); mark(); label(inst.chord); return; } const m = KEYS[id][k]; if (m == null) return; if (id === 'violin' || id === 'sax') { heldKey = k; inst.sustain(m, [.5,.5], id === 'violin' ? (m > 75 ? 3 : 2) : 0); } else inst.hit(m, .85); });
  addEventListener('keyup', e => { if (e.key.toLowerCase() === heldKey) { heldKey = null; inst.release(); } });
  list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.i); });
  $('.room-places').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $('.phong-ten').textContent = b.title; $('.room-places').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); room.querySelectorAll('.bg').forEach(i => i.classList.toggle('on', i.dataset.r === b.dataset.r)); N.Snd.setRoom(b.dataset.r); if (N.Snd.live && !Song.on) setTimeout(sample, 240); });
  new ResizeObserver(layout).observe(area);
  return {
    set, setHang(h) { stopSo(); setHang(h); }, sync(n) { if (!active) set(n, true); }, layout, get id() { return id; },
    enter(q) { if (q !== on) { on = q; room.style.setProperty('--in', q); } const a = q > .8; if (a !== active) { active = a; room.inert = !a; if (a && !Song.on) say(hintFor()); if (!a) { stopSo(); stopDemo(); openSongs(false); inst && inst.up(); } } },
    tick(dt, t) { Rec.tick(); Song.tick(); if (on <= 0 || !inst) return; inst.tick(dt, t); ring = (ring || 0)*Math.exp(-dt*1.1); big.style.opacity = Math.min(1, Math.max(ring, inst.held ? 1 : 0))*.13; if (!N.reduced) big.style.transform = `translate(-50%,-50%) scale(${1+N.Snd.level*.05})`; }
  };
})();

/* Màn đầu: chữ NGÂN + nhạc cụ chơi được, cuộn xuống thì chui qua lỗ thoát âm vào phòng thử. */
N.Hero = (() => {
  const sec = N.at('hero'), st = N.at('stage'); if (!sec || !st) return; const $ = s => st.querySelector(s), zo = $('.zoomer'), room = $('.room'), copy = N.at('copy'), rail = N.at('rail'), hint = N.at('hint'), soc = N.at('soc'), price = N.at('gia'), name = N.at('ten'), noteEl = N.at('note'), buyA = N.at('mua'), playB = N.at('nghe'), nextB = N.at('next'), dots = N.ORDER.map(i => N.at('dot-'+i));
  [...dots, nextB].forEach((b,i) => { b.classList.add('ng-nut'); if (i < 6) b.classList.add('ng-dot'); b.setAttribute('role', 'button'); b.tabIndex = 0; if (i < 6) b.setAttribute('aria-label', N.PLAY[N.ORDER[i]].label); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }); });
  const word = new N.Word($('.word')), insts = {}; let cur = 0, inst, W, H, p = 0, mx = 0, my = 0, px = 0, py = 0, busy = false, pressed = false, G = {}, mob = false;
  const smooth = (a,b,x) => { x = Math.max(0, Math.min(1, (x-a)/(b-a))); return x*x*(3-2*x); };

  function measure() {
    W = st.clientWidth; H = st.clientHeight; mob = W < 760; const m = document.createElement('canvas').getContext('2d'); m.font = '400 100px "Abril Fatface"';
    const w = t => m.measureText(t).width/100; let s, rows, base;
    if (mob) { const gap = .34, s0 = W*.93/(w('Â')+w('N')+gap); s = Math.min(s0, H*.3); const c = W/2; base = H*.33; rows = [{t:'N',x:c-gap*s/2-w('N')*s,y:0},{t:'G',x:c+gap*s/2,y:0},{t:'Â',x:c-gap*s/2-w('Â')*s,y:s*.98},{t:'N',x:c+gap*s/2,y:s*.98}]; G.cx = c; G.H = H-copy.offsetHeight+30; }
    else { const gap = .44, x0 = W*.078; s = Math.min(W*.735/(w('NGÂ')+w('N')+gap), H*.56); base = H*.615; rows = [{t:'NGÂ',x:x0,y:0},{t:'N',x:x0+(w('NGÂ')+gap)*s,y:0}]; G.cx = x0+(w('NGÂ')+gap/2)*s; G.H = H; }
    const top = s*.98, y0 = base-top; rows.forEach(r => r.y += top);
    word.layout(rows, s, W, rows[rows.length-1].y+s*.1); $('.word').style.top = y0+'px'; G.s = s;
  }
  function placeInst(i) {
    const h = i.c.hero, [w,k] = N.SIZE[i.id], r = k/w; let L, cy, cx = G.cx, rot = h.rot || 0;
    if (h.w) { L = (mob ? W*.98 : Math.min(W*h.w, H*.98))*r; cy = (mob ? G.H-24 : H*h.bottom)-L/2; if (!mob) cx = W*h.x; }
    else if (rot) { const len = h.h*(mob ? G.H : H); L = len*r; cy = (mob ? h.top*H : Math.max(h.top*H, 106))+len/2; }
    else { L = h.h*(mob ? Math.max(G.H, H*.72) : H); cy = (mob ? h.top*H : Math.max(h.top*H, 106))+L/2; if (h.dx) cx += h.dx*L; }
    i.place(cx, cy, L, rot); const dx = (i.c.focus[0]-.5)*i.w, dy = (i.c.focus[1]-.5)*i.h, c = Math.cos(i.rot), s = Math.sin(i.rot); i.F = [cx+dx*c-dy*s, cy+dx*s+dy*c];
  }
  /* Tên, giá và nút không được nằm dưới cây đàn: hẹp thì xếp dọc, cây vĩ của violin nghỉ lệch sang phải. */
  const TT = {b:name.parentElement, gia:price, giao:price.nextElementSibling, ten:name, loi:noteEl, nut:noteEl.nextElementSibling};
  function xep() {
    const {b, giao, ten, nut} = TT, dat = (e, o) => { for (const k in o) o[k] === null ? e.style.removeProperty(k) : e.style.setProperty(k, o[k], 'important'); };
    if (!b || !giao || !nut) return; dat(copy, {'flex-direction':null, 'row-gap':null}); dat(b, {'border-left':null, 'padding-left':null, 'max-width':null}); dat(giao, {display:null}); if (inst) inst.bl = 0;
    if (!inst || mob || getComputedStyle(copy).bottom === '0px') return;
    const x0 = st.getBoundingClientRect().left, rg = document.createRange(), phai = e => { rg.selectNodeContents(e); return rg.getBoundingClientRect().right-x0; }, rong = () => Math.max(...[TT.gia, giao, ten, TT.loi, nut].map(phai));
    const than = inst.cx-(inst.c.hero.rot ? inst.h : inst.w)/2-28;
    if (rong() > than) {
      const l = nut.getBoundingClientRect().left-x0, dem = parseFloat(getComputedStyle(b).paddingLeft), can = Math.max(phai(ten), phai(nut))-l;
      if (than-l >= can) dat(b, {'max-width':than-l+dem+4+'px'});
      else { dat(copy, {'flex-direction':'column', 'row-gap':'14px'}); dat(b, {'border-left':'0', 'padding-left':'0'}); const l2 = copy.getBoundingClientRect().left-x0; dat(b, {'max-width':Math.max(phai(ten)-l2, phai(nut)-l2, Math.min(394, than-l2))+'px'});
        if (copy.getBoundingClientRect().top-st.getBoundingClientRect().top < H*.615+18) dat(giao, {display:'none'}); }
    }
    if (inst.bow) inst.bl = Math.max(0, Math.min(.5, (rong()+20-(inst.cx-inst.w*1.12))/inst.w));
  }
  function get(id) { if (!insts[id]) insts[id] = new N.Inst(id); return insts[id]; }
  function info(id, first) {
    const q = N.byId(id); price.textContent = N.vnd(q.price); name.textContent = `${q.kind} ${q.name}`; noteEl.textContent = q.note; buyA.href = N.link(q);
    dots.forEach((b,i) => b.setAttribute('aria-pressed', i === cur));
    if (!first && !N.reduced) [price, name, noteEl].forEach((e,i) => e.animate([{transform:'translateY(60%)',opacity:0},{transform:'none',opacity:1}], {duration:700, delay:80*i, easing:'cubic-bezier(.2,.8,.2,1)', fill:'backwards'}));
  }
  function go(n, first) {
    if (busy || (n === cur && !first)) return; const dir = first || n > cur ? 1 : -1, old = inst; cur = (n+N.ORDER.length)%N.ORDER.length; const id = N.ORDER[cur]; inst = get(id); placeInst(inst); N.Snd.load(inst.bank); zo.append(inst.el); info(id, first); xep(); word.show(id); N.Room.sync(id); hint.textContent = inst.c.strings ? 'Lướt chuột ngang dây đàn' : inst.z ? 'Chạm vào từng trống' : 'Giữ và kéo để chơi';
    if (id === 'piano') hint.textContent = 'Bấm vào đàn để nghe'; if (id === 'violin') hint.textContent = 'Giữ và kéo dọc cần đàn';
    if (N.reduced) { old && old.el.remove(); return; }
    busy = true; const E = 'cubic-bezier(.7,0,.15,1)'; inst.up();
    if (old) { old.up(); old.el.animate([{translate:'0 0',rotate:'0deg'},{translate:`0 ${-dir*115}vh`,rotate:`${dir*5}deg`}], {duration:950, easing:E}).onfinish = () => { if (old !== inst) old.el.remove(); }; }
    inst.el.animate([{translate:`0 ${dir*115}vh`,rotate:`${-dir*6}deg`},{translate:'0 0',rotate:'0deg'}], {duration: first ? 1500 : 1050, delay: first ? 150 : 60, easing: first ? 'cubic-bezier(.16,1,.3,1)' : E, fill:'backwards'}).onfinish = () => { busy = false; greet(); };
  }
  function greet() { // tự ngân một tiếng để chào
    if (p > .3) return; const i = inst; N.Snd.poke(.85);
    if (i.id === 'guitar') i.strum('Am'); else if (i.id === 'dantranh') [2,4,5,7,9,11].forEach((k,j) => setTimeout(() => i.hit(k, .7), j*55)); else if (i.z) ['kick','tom1','tom2','crash'].forEach((k,j) => setTimeout(() => i.hit(k, .7), j*130)); else if (i.id === 'piano') [48,55,64,72].forEach((m,j) => setTimeout(() => i.hit(m, .6, [.5,.4]), j*90)); else { i.sustain(i.id === 'violin' ? 74 : 67, [.5,.5], 2); setTimeout(() => i.release(), 700); }
  }
  const pos = e => { const r = st.getBoundingClientRect(); return inst.local(e.clientX-r.left-zx, e.clientY-r.top-zy); }; let zx = 0, zy = 0;
  st.addEventListener('pointermove', e => { mx = e.clientX/innerWidth-.5; my = e.clientY/innerHeight-.5; if (!inst || busy || p > .25 || e.target.closest('button,a,.room,.ng-nut')) return; if (inst.move(pos(e), pressed)) hint.classList.add('done'); });
  st.addEventListener('pointerdown', e => { if (!inst || busy || p > .25 || e.target.closest('button,a,.room,.ng-nut')) return; N.Snd.unlock(); if (inst.down(pos(e))) { pressed = true; hint.classList.add('done'); if (e.pointerType === 'mouse') e.preventDefault(); } });
  for (const v of ['pointerup','pointercancel']) addEventListener(v, () => { pressed = false; inst && inst.up(); });
  st.addEventListener('pointerleave', () => inst && inst.leave());
  dots.forEach((b,i) => b.addEventListener('click', () => go(i)));
  nextB.addEventListener('click', () => go((cur+1)%N.ORDER.length));
  playB.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); N.Snd.unlock(); setTimeout(greet, 60); });

  function tick(dt, t) {
    const r = sec.getBoundingClientRect(), vis = r.bottom > 0; if (!vis || !inst) return; const span = H*1.7; p = Math.max(0, Math.min(1, -r.top/span)); H = st.clientHeight;
    if (p < 1) {
      px += (mx-px)*Math.min(1, dt*4); py += (my-py)*Math.min(1, dt*4); const q = N.reduced ? 0 : 1, e = smooth(0, .8, p), S = 1+Math.pow(p, 1.8)*7*q, [fx,fy] = inst.F;
      zx = -px*22*q*(1-e)+(W/2-fx)*e; zy = -py*12*q*(1-e)+(H/2-fy)*e;
      zo.style.transformOrigin = `${fx}px ${fy}px`; zo.style.transform = `translate3d(${zx}px,${zy}px,0) scale(${S})`;
      { const x = px*14*q, y = -p*H*.18, k = 1+p*.5*q; word.cv.style.transform = `translate3d(${x}px,${y}px,0) scale(${k})`; word.at(x, y, k); } word.cv.style.opacity = 1-smooth(.12, .5, p);
      const o = 1-smooth(.03, .2, p); copy.style.opacity = rail.style.opacity = hint.style.opacity = soc.style.opacity = o; st.classList.toggle('deep', p > .2);
      const diag = Math.hypot(W, H)/2, r0 = inst.c.r*inst.w*S*smooth(0, .1, p), R = r0+(diag*1.04-r0)*Math.pow(smooth(.3, .93, p), 1.4);
      room.style.clipPath = p <= 0 ? 'circle(0px at 50% 50%)' : p > .94 ? 'none' : `circle(${R}px at ${fx+zx}px ${fy+zy}px)`; room.style.visibility = p <= 0 ? 'hidden' : 'visible';
      inst.tick(dt, t); word.tick(dt, t, inst.e > 0 || N.Snd.rms > .002 ? Math.max(inst.e*.75, N.Snd.level) : 0, inst.e*1.4);
    } else { room.style.clipPath = 'none'; room.style.visibility = 'visible'; zo.style.transform = 'translate3d(0,-300vh,0)'; }
    N.Room.enter(smooth(.62, .97, p), p);
  }
  let stale = false;
  function resize() { if (!st.clientWidth) { stale = true; return; } stale = false; measure(); if (inst) { placeInst(inst); xep(); } }
  let lw = 0, lh = 0; addEventListener('resize', () => { if (innerWidth === lw && Math.abs(innerHeight-lh) < 120) return; lw = innerWidth; lh = innerHeight; resize(); });
  return {wake() { if (stale) resize(); }, start() { document.fonts && document.fonts.ready.then(xep); lw = innerWidth; lh = innerHeight; measure(); go(0, true); }, tick, go, get end() { return sec.getBoundingClientRect().top+scrollY+H*1.72; }, get p() { return p; }};
})();

if (N.Hero) { N.starts.push(() => { N.Room.set('guitar', true); N.Hero.start(); }); N.tasks.push((dt, t) => { N.Hero.tick(dt, t); N.Room.tick(dt, t); }); }
