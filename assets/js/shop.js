/* CYAN — 시안 숍: 도자기 사진 (data.js → shopPhotos) · 구매 안내 (네이버 쇼핑 링크는 data.js → shopStores) */
(function () {
  'use strict';

  var C = window.CYAN;
  var list = document.getElementById('shopStores');
  if (list) list.innerHTML = C.util.linkCards(C.data.shopStores);

  /* 시안과 킨요민의 도자기: 사진 목록 → 누르면 크게 (main.js → util.photoGallery) */
  var photos = C.data.shopPhotos || [];
  var look = document.getElementById('look');
  if (look) look.hidden = !photos.length;
  C.util.photoGallery(photos, document.getElementById('shopPhotos'), document.getElementById('photoModal'));
})();
