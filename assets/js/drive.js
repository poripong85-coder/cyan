/* CYAN — 시안 가는 길
   광덕산 초입 → 호두나무가 주르륵 선 좁은 산길 → 모퉁이 → 개울과 조용한 시골 마을 → 다리를 건너면 시안이 화악 → 차에서 내려 보기 → 홈 (약 20초)
   크레용 그림(assets/img/drive/)을 캔버스 위에 원근으로 놓아, 차 안에서 보는 것처럼 그립니다.
   미리 보기: drive.html?season=spring · ?speed=3 (빨리) · ?pause=12 (그 순간에 멈춤) */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var cv = $('cv'), ctx = cv.getContext('2d'), world = $('world'), carEl = $('car'), cap = $('cap');
  var q = new URLSearchParams(location.search);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPEED = +q.get('speed') || 1;
  var PAUSE = q.has('pause') ? +q.get('pause') : null;

  /* 계절 ---------------------------------------------------------- */
  var mo = new Date().getMonth() + 1;
  var SEASON = q.get('season') || (mo >= 3 && mo <= 5 ? 'spring' : mo >= 6 && mo <= 8 ? 'summer' : mo >= 9 && mo <= 11 ? 'autumn' : 'winter');
  var PAL = {
    spring: { sky: ['#C9E3F2', '#FBF1DE'], grass: '#B9DF9E', far: '#D3E8BC', dirt: '#DCCAA6', fx: 'petal' },
    summer: { sky: ['#B5DAF0', '#F3F1D8'], grass: '#A2D486', far: '#C4E1A9', dirt: '#D6C49F', fx: 'mote' },
    autumn: { sky: ['#C3DCEB', '#FAEBCB'], grass: '#D9C682', far: '#E6D7A6', dirt: '#D8C096', fx: 'leaf' },
    winter: { sky: ['#CFDFEA', '#F3F1EA'], grass: '#F5F4EF', far: '#E8EAE8', dirt: '#E2DCCF', fx: 'snow' }
  }[SEASON] || {};
  var ROAD = '#D6CFC2', WATER = '#A3D1EB', WATER2 = '#C9E6F5', RAIL = '#DAD6CD', RAIL2 = '#C9C4BA';
  var TREES = { spring: ['tree-spring-1', 'tree-spring-2', 'tree-summer-1'], summer: ['tree-summer-1', 'tree-summer-2'],
    autumn: ['tree-autumn-1', 'tree-autumn-2', 'tree-summer-2'], winter: ['tree-winter-1', 'tree-winter-2'] }[SEASON];
  var PINES = SEASON === 'winter' ? ['pine-snow', 'pine-1'] : ['pine-1', 'pine-2'];
  var WALNUT_TREE = SEASON === 'winter' ? 'tree-winter-1' : SEASON === 'autumn' ? 'tree-autumn-2' : 'walnut-tree';

  /* 좁은 산길: 살짝 왼쪽 → 오른쪽으로 도는 모퉁이 ------------------ */
  var STEP = 0.5, ZMAX = 900, NZ = ZMAX / STEP;
  var SL = new Float32Array(NZ + 2), XC = new Float32Array(NZ + 2);
  var s3 = function (a, b, z) { var t = Math.min(1, Math.max(0, (z - a) / (b - a))); return t * t * (3 - 2 * t); };
  var curv = function (z) { return -0.004 * (s3(24, 34, z) - s3(46, 56, z)) + 0.0125 * (s3(68, 82, z) - s3(108, 122, z)); };
  for (var i = 1; i <= NZ + 1; i++) { SL[i] = SL[i - 1] + curv(i * STEP) * STEP; XC[i] = XC[i - 1] + SL[i - 1] * STEP; }
  var at = function (arr, z) { z = Math.max(0, Math.min(ZMAX - STEP, z)); var k = z / STEP, j = k | 0; return arr[j] + (arr[j + 1] - arr[j]) * (k - j); };

  /* 시간표 (초 → 앞으로 간 거리 m) --------------------------------- */
  var mono = function (xs, ys) {
    var n = xs.length, d = [], m = [], t = [], j;
    for (j = 0; j < n - 1; j++) { d[j] = xs[j + 1] - xs[j]; m[j] = (ys[j + 1] - ys[j]) / d[j]; }
    t[0] = m[0]; t[n - 1] = m[n - 2];
    for (j = 1; j < n - 1; j++) t[j] = m[j - 1] * m[j] <= 0 ? 0 : (m[j - 1] + m[j]) / 2;
    for (j = 0; j < n - 1; j++) {
      if (!m[j]) { t[j] = t[j + 1] = 0; continue; }
      var a = t[j] / m[j], b = t[j + 1] / m[j], s = a * a + b * b;
      if (s > 9) { var k = 3 / Math.sqrt(s); t[j] = k * a * m[j]; t[j + 1] = k * b * m[j]; }
    }
    return function (x) {
      if (x <= xs[0]) return ys[0];
      if (x >= xs[n - 1]) return ys[n - 1];
      for (j = 0; j < n - 2 && x > xs[j + 1]; j++);
      var h = d[j], u = (x - xs[j]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * ys[j] + (u3 - 2 * u2 + u) * h * t[j] + (-2 * u3 + 3 * u2) * ys[j + 1] + (u3 - u2) * h * t[j + 1];
    };
  };
  var camZ = mono([0, 1.5, 4, 7, 9.5, 11.2, 13, 15, 16.2], [0, 8, 46, 94, 134, 160, 182, 196.5, 200]);
  var STOP_Z = 200, REVEAL_Z = 157;
  var REVEAL_T = 0; for (var tt = 0; tt < 40; tt += 0.02) { if (camZ(tt) >= REVEAL_Z) { REVEAL_T = tt; break; } }
  var T_OUT = 16.8, T_END = 19.4, AUTO_HOME = 7;

  /* 한 줄씩 나오는 글 */
  var CAPS = [
    [0.4, 2.8, '광덕산 초입', 'big'],
    [3.2, 5.4, '호두나무가 주르륵, 좁은 산길'],
    [5.8, 8.2, '이 모퉁이를 돌면…'],
    [8.6, REVEAL_T - 0.3, '졸졸 개울 따라, 조용한 시골 마을'],
    [REVEAL_T + 0.15, REVEAL_T + 1, '어?', 'big'],
    [REVEAL_T + 1.2, REVEAL_T + 4.2, '오, 여기 이런 곳이 있었네.'],
    [15.4, T_OUT + 0.4, '잠깐 내려 볼까요?']
  ];

  /* 세상에 놓을 것들 ----------------------------------------------- */
  var seed = 7;
  var R = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  var pick = function (a) { return a[(R() * a.length) | 0]; };
  var objs = [];
  var add = function (n, z, x, h, o) { objs.push({ n: n, z: z, x: x, h: h, o: o || {} }); };
  // 개울: 모퉁이를 돌면 왼쪽을 따라오다가(108–153), 다리 밑으로 길을 가로지르고(150–161), 건너편 시안 앞으로(159–)
  var inStream = function (z, x) { return (z > 106 && z < 154 && x > -8.2 && x < -4.2) || (z > 149 && z < 162) || (z > 157 && x > 4.4 && x < 9.6); };
  var RW = 1.5, DW = 2.1;   // 좁은 산길: 포장 폭의 반 · 흙길 가장자리

  add('sign-gwangdeok', 22, 3.6, 2.9);
  // 호두나무가 길 양쪽에 주르륵 (계절마다 잎이 바뀜, 겨울엔 빈 가지)
  for (var z = 7; z < 148; z += 6.2 + R() * 1.2) {
    [-1, 1].forEach(function (sd) {
      var x = sd * (3.0 + R() * .4);
      if (!inStream(z, x)) add(WALNUT_TREE, z + R() * .8, x, 5.4 + R() * 1.2, { flip: R() < .5 });
    });
  }
  // 그 뒤로 광덕산 숲 (모퉁이 안쪽 오른쪽은 빽빽하게: 시안이 보이지 않게)
  for (z = 6; z < 126; z += 4 + R() * 4) {
    [-1, 1].forEach(function (sd) {
      var dense = sd > 0 && z > 64 && z < 124;
      if (R() < (dense ? 0.95 : 0.6)) {
        var x = sd * (7 + R() * (dense ? 5 : 12));
        if (!inStream(z, x)) add(R() < 0.6 ? pick(PINES) : pick(TREES), z + R() * 2, x, 6.5 + R() * 3.5, { flip: R() < .5 });
      }
      if (R() < 0.5) add(R() < 0.6 ? pick(PINES) : pick(TREES), z + R() * 3, sd * (19 + R() * 22), 7 + R() * 4, { flip: R() < .5 });
    });
  }
  // 전봇대
  for (z = 40; z < 150; z += 42) add('pole', z, 4.6, 8.4);
  // 개울과 조용한 시골 마을 (조금 바랜 색)
  add('sign-walnut', 118, 2.9, 2.4);
  add('farm-1', 126, -13, 6.2); add('jars', 130, -9.4, 1.1);
  add('farm-2', 134, 16, 6.0);
  add('farm-3', 146, -15, 6.2);
  [[136, -22], [129, -21]].forEach(function (p) { add(WALNUT_TREE, p[0], p[1], 6 + R() * 2, { flip: R() < .5 }); });
  // 시안을 가리는 오른쪽 나무들 (다리를 건너면 확 트임)
  [[126, 7.2], [131, 10.5], [136, 7.8], [141, 11.2], [145, 7.4], [149, 10]].forEach(function (p) { add(R() < .5 ? pick(PINES) : WALNUT_TREE, p[0], p[1], 7.5 + R() * 2.5, { flip: R() < .5 }); });
  // 다리 난간
  [-1.9, 1.9].forEach(function (x) { add('rail', 149.5, x, 1.0, { z1: 161 }); });
  // 다리를 건너면: 시안 — 계단 세 칸 위 작은 북스테이, 그 옆에 더 큰 갤러리
  add('sign-cyan', 197, 2.8, 2.1);
  add('terrace', 236.05, 12.65, 1.35, { reveal: true });            // 축대 1.2m · 계단 세 칸
  add('cyan-house', 236, 12, 6.6, { reveal: true, y: 1.24 });
  add('cyan-gallery', 238, 27, 9.2, { reveal: true });
  for (var w = 0; w < 16; w++) add('walnut', 206 + R() * 40, 10 + R() * 26, 0.42);
  [[256, 9], [262, 22], [270, 38], [252, 44], [278, 16], [266, 52]].forEach(function (p) { add(WALNUT_TREE, p[0], p[1], 7 + R() * 2, { flip: R() < .5 }); });
  for (z = 162; z < 300; z += 7 + R() * 6) add(R() < .5 ? pick(PINES) : pick(TREES), z, -(9 + R() * 24), 7 + R() * 3.5, { flip: R() < .5 });
  for (z = 280; z < 360; z += 8) add(pick(PINES), z, (R() - .3) * 80, 9 + R() * 3);
  // 길가 풀 · 꽃 (속도감)
  for (z = 2; z < 280; z += 1.6 + R() * 2.2) {
    [-1, 1].forEach(function (sd) {
      var x = sd * (DW + .1 + R() * .9);
      if (inStream(z, x)) return;
      if (SEASON === 'winter' && R() < .7) return;
      add(SEASON !== 'winter' && R() < .25 ? 'flowers' : (R() < .5 ? 'grass-1' : 'grass-2'), z, x, 0.45 + R() * .2, { flip: R() < .5 });
    });
  }
  // 내린 뒤 보이는 우리 차
  add('car', STOP_Z + 3.4, -0.3, 1.55, { after: T_OUT });

  var CLOUDS = [[0.08, .10, 1], [0.34, .05, .8], [0.58, .13, 1.1], [0.83, .07, .9], [1.1, .12, 1], [1.36, .06, .85]];

  /* 그림 불러오기 */
  var names = {};
  objs.forEach(function (o) { names[o.n] = 1; });
  ['mountains', 'cloud-1', 'cloud-2'].forEach(function (n) { names[n] = 1; });
  delete names.rail;
  var IMG = {};
  var load = Object.keys(names).map(function (n) {
    return new Promise(function (res) {
      var im = new Image(); im.onload = im.onerror = function () { res(); };
      im.src = 'assets/img/drive/' + n + '.webp'; IMG[n] = im;
    });
  });

  /* 카메라 · 화면 --------------------------------------------------- */
  var cam = { z: 0, x: 0, h: 1.25, yaw: 0, hy: 0.40 };
  var W = 0, H = 0, F = 0, HY = 0, DPR = 1, DPR_MAX = 2, noise = null;
  var resize = function () {
    var r = world.getBoundingClientRect();
    W = r.width; H = r.height; DPR = Math.min(window.devicePixelRatio || 1, DPR_MAX);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    F = W / H < .9 ? W * 1.15 : Math.min(W * 0.9, H * 1.15);   // 세로 화면은 조금 당겨서
  };
  var makeNoise = function () {
    var c = document.createElement('canvas'); c.width = c.height = 160;
    var g = c.getContext('2d'), d = g.createImageData(160, 160);
    for (var k = 0; k < d.data.length; k += 4) { var v = Math.random(); d.data[k] = 110; d.data[k + 1] = 90; d.data[k + 2] = 60; d.data[k + 3] = v < .55 ? 0 : (v - .55) * 70; }
    g.putImageData(d, 0, 0);
    return ctx.createPattern(c, 'repeat');
  };

  var heading = function () { return at(SL, cam.z) + cam.yaw; };
  var proj = function (z, x, y) {
    var dz = z - cam.z;
    if (dz < 0.45) return null;
    var rel = at(XC, z) + x - (at(XC, cam.z) + cam.x) - heading() * dz, k = F / dz;
    return { x: W / 2 + rel * k, y: HY + (cam.h - (y || 0)) * k, k: k, dz: dz };
  };
  var quad = function (za, zb, xl, xr, color, yl) {
    var a = proj(za, xl, yl), b = proj(za, xr, yl), c = proj(zb, xr, yl), d = proj(zb, xl, yl);
    if (!a || !b || !c || !d) return;
    ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(a.x - .6, a.y + .6); ctx.lineTo(b.x + .6, b.y + .6); ctx.lineTo(c.x + .6, c.y - .6); ctx.lineTo(d.x - .6, d.y - .6);
    ctx.closePath(); ctx.fill();
  };
  var clipQuad = function (z0, z1, a, b, xl, xr, color) { var za = Math.max(z0, a), zb = Math.min(z1, b); if (za < zb) quad(za, zb, xl, xr, color); };

  /* 한 장면 그리기 --------------------------------------------------- */
  var parts = [], revealAmt = 0, T = 0;
  var draw = function () {
    HY = H * cam.hy;
    var hd = heading();
    // 하늘
    var sky = ctx.createLinearGradient(0, 0, 0, HY);
    sky.addColorStop(0, PAL.sky[0]); sky.addColorStop(1, PAL.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, HY + 2);
    // 구름 (멀리 있어 방향만 따라 움직임)
    CLOUDS.forEach(function (c, j) {
      var im = IMG[j % 2 ? 'cloud-2' : 'cloud-1']; if (!im.width) return;
      var span = W * 1.6, cw = Math.min(W, H) * .22 * c[2];
      var x = ((c[0] * span - hd * F * .9 + T * 3 * (j % 2 ? 1 : .6)) % span + span) % span - (span - W) / 2 - cw / 2;
      ctx.globalAlpha = .92; ctx.drawImage(im, x, HY * c[1] + 8, cw, cw * im.height / im.width); ctx.globalAlpha = 1;
    });
    // 산 (광덕산) — 좌우로 뒤집어 이어 붙임
    var mi = IMG.mountains;
    if (mi.width) {
      var sx = mi.width * .05, sw = mi.width * .9;            // 그림 양 끝(가파르게 떨어지는 곳)은 잘라 이음매를 없앰
      var mh = H * .2, mw = mh * sw / mi.height, off = W * .5 - mw * .55 - hd * F * .85, base = ((off % (2 * mw)) + 2 * mw) % (2 * mw) - 2 * mw;
      for (var x = base, n = 0; x < W; x += mw, n++) {
        if (n % 2) { ctx.save(); ctx.translate(x + mw, HY - mh + H * .012); ctx.scale(-1, 1); ctx.drawImage(mi, sx, 0, sw, mi.height, -.5, 0, mw + 1, mh); ctx.restore(); }
        else ctx.drawImage(mi, sx, 0, sw, mi.height, x - .5, HY - mh + H * .012, mw + 1, mh);
      }
    }
    // 땅
    var gr = ctx.createLinearGradient(0, HY, 0, H);
    gr.addColorStop(0, PAL.far); gr.addColorStop(.35, PAL.grass); gr.addColorStop(1, PAL.grass);
    ctx.fillStyle = gr; ctx.fillRect(0, HY, W, H - HY);
    // 길 · 개울 · 다리 (멀리서 가까이로)
    var NS = 120, near = .5, far = 430;
    for (var s = NS - 1; s >= 0; s--) {
      var z0 = cam.z + near * Math.pow(far / near, s / NS), z1 = cam.z + near * Math.pow(far / near, (s + 1) / NS);
      var flow = (((z0 + T * 2.2) / 2.4) | 0) % 2 ? WATER : WATER2;
      clipQuad(z0, z1, 108, 153, -8, -4.6, flow);           // 왼쪽을 따라오는 개울
      clipQuad(z0, z1, 150, 161, -140, 140, flow);           // 길을 가로지르는 개울
      clipQuad(z0, z1, 159, 420, 5.4, 9.4, flow);            // 건너편, 시안 앞을 흐르는 개울
      var bridge = z0 > 150 && z0 < 161;
      if (!bridge) quad(z0, z1, -DW, DW, PAL.dirt);
      quad(z0, z1, -RW, RW, bridge ? '#DFDACF' : ROAD);      // 가운데 선 없는 좁은 산길
    }
    // 크레용 결
    if (noise) { ctx.globalAlpha = .9; ctx.fillStyle = noise; ctx.fillRect(0, HY, W, H - HY); ctx.globalAlpha = 1; }

    // 세워진 것들 (멀리서 가까이로)
    var vis = [];
    objs.forEach(function (o) {
      if (o.o.after && T < o.o.after) return;
      var dz = o.z - cam.z;
      if (o.n === 'rail') { if (o.o.z1 - cam.z > .6 && dz < 430) vis.push({ o: o, dz: Math.max(dz, .6) }); return; }
      if (dz < .7 || dz > 440) return;
      vis.push({ o: o, dz: dz });
    });
    vis.sort(function (p, q2) { return q2.dz - p.dz; });
    vis.forEach(function (v) {
      var o = v.o;
      if (o.n === 'rail') {
        var za = Math.max(o.z, cam.z + .6), zb = o.o.z1;
        for (var zz = za; zz < zb; zz += 1.5) {
          var e = Math.min(zz + 1.5, zb), p0 = proj(zz, o.x, 0), p1 = proj(e, o.x, 0), p2 = proj(e, o.x, o.h), p3 = proj(zz, o.x, o.h);
          if (!p0 || !p1) continue;
          ctx.fillStyle = RAIL; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.closePath(); ctx.fill();
          ctx.fillStyle = RAIL2; ctx.fillRect(p3.x - p3.k * .07, p3.y, p3.k * .14, p0.y - p3.y);
        }
        return;
      }
      var im = IMG[o.n]; if (!im || !im.width) return;
      var p = proj(o.z, o.x, o.o.y || 0); if (!p) return;   // y: 땅에서 띄움 (계단 위 북스테이)
      var h = o.h * p.k, wdt = h * im.width / im.height;
      if (h > H * 3 || p.x + wdt / 2 < -40 || p.x - wdt / 2 > W + 40) return;
      var alpha = Math.min(1, (440 - v.dz) / 110), sc = 1;
      if (o.o.reveal) { alpha *= revealAmt; sc = .9 + .1 * revealAmt + .05 * Math.sin(Math.min(1, revealAmt) * Math.PI); }
      if (o.o.after) alpha *= Math.min(1, (T - o.o.after) / .6);
      if (alpha <= 0) return;
      h *= sc; wdt *= sc;
      ctx.globalAlpha = alpha;
      if (o.o.flip) { ctx.save(); ctx.translate(p.x, 0); ctx.scale(-1, 1); ctx.drawImage(im, -wdt / 2, p.y - h, wdt, h); ctx.restore(); }
      else ctx.drawImage(im, p.x - wdt / 2, p.y - h, wdt, h);
      ctx.globalAlpha = 1;
    });

    // 시안이 화악: 따뜻한 빛 · 반짝임
    if (revealAmt > 0) {
      var since = T - REVEAL_T, hp = proj(STOP_Z + 35, 20, 5);
      if (hp && since < 3.4) {
        var g = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, Math.max(W, H) * .55);
        var ga = .5 * Math.sin(Math.PI * Math.min(1, since / 3.4));
        g.addColorStop(0, 'rgba(255,240,196,' + ga + ')'); g.addColorStop(1, 'rgba(255,240,196,0)');
        ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      }
      SPARK.forEach(function (sp, j) {
        var pp = proj(sp[0], sp[1], sp[2]); if (!pp) return;
        var tw = Math.pow(Math.max(0, Math.sin(T * 2.6 + j * 1.7)), 6) * (since < 5 ? 1 : .45) * revealAmt;
        if (tw < .02) return;
        var r = Math.min(16, Math.max(3, pp.k * .35)) * (.6 + tw * .6);
        ctx.globalAlpha = tw; ctx.fillStyle = '#FFF6D2';
        ctx.beginPath(); ctx.moveTo(pp.x, pp.y - r); ctx.quadraticCurveTo(pp.x, pp.y, pp.x + r, pp.y); ctx.quadraticCurveTo(pp.x, pp.y, pp.x, pp.y + r);
        ctx.quadraticCurveTo(pp.x, pp.y, pp.x - r, pp.y); ctx.quadraticCurveTo(pp.x, pp.y, pp.x, pp.y - r); ctx.fill();
        ctx.globalAlpha = 1;
      });
    }

    // 맑은 공기: 계절 입자 (꽃잎 · 낙엽 · 눈 · 햇빛 알갱이)
    parts.forEach(function (p) {
      var pp = proj(p.z, p.x, p.y); if (!pp) return;
      var r = Math.min(14, pp.k * p.s);
      if (r < .6) return;
      ctx.globalAlpha = Math.min(1, (60 - pp.dz) / 20) * (PAL.fx === 'mote' ? .7 : .92);
      if (PAL.fx === 'snow' || PAL.fx === 'mote') {
        ctx.fillStyle = PAL.fx === 'snow' ? '#FFFFFF' : '#FFF7C8';
        ctx.beginPath(); ctx.arc(pp.x, pp.y, r, 0, 6.283); ctx.fill();
      } else {
        ctx.save(); ctx.translate(pp.x, pp.y); ctx.rotate(p.a + T * p.spin);
        ctx.fillStyle = PAL.fx === 'petal' ? '#F6B3C4' : p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, r, r * .55, 0, 0, 6.283); ctx.fill(); ctx.restore();
      }
      ctx.globalAlpha = 1;
    });
  };
  var SPARK = [];
  for (var sj = 0; sj < 16; sj++) SPARK.push([STOP_Z + 26 + R() * 18, 8 + R() * 28, 1.5 + R() * 9]);

  var spawn = function (p, ahead) {
    p.z = cam.z + (ahead ? 22 + R() * 30 : 3 + R() * 48);
    p.x = (R() - .5) * 18; p.y = .3 + R() * 3.6; p.a = R() * 6; p.spin = (R() - .5) * 3;
    p.s = { snow: .045, mote: .03, petal: .07, leaf: .09 }[PAL.fx] * (.7 + R() * .6);
    p.c = ['#E5603F', '#F0A23A', '#C98B4B'][(R() * 3) | 0];
  };
  for (var pi = 0; pi < 46; pi++) { var p0 = {}; spawn(p0, false); parts.push(p0); }

  /* 움직임 --------------------------------------------------------- */
  var charm = $('charm'), th = 0, om = 0, lastZ = 0, ended = false, autoT = null;
  var ease = function (t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); };
  var capIdx = -1;
  var setCaption = function () {
    var on = -1;
    for (var k = 0; k < CAPS.length; k++) if (T >= CAPS[k][0] && T < CAPS[k][1]) on = k;
    if (on === capIdx) return;
    capIdx = on;
    cap.classList.remove('is-on');
    if (on < 0) return;
    setTimeout(function () {
      if (capIdx !== on) return;
      cap.textContent = CAPS[on][2]; cap.classList.toggle('is-big', CAPS[on][3] === 'big'); cap.classList.add('is-on');
    }, 120);
  };
  var step = function (dt) {
    var zNow = camZ(Math.min(T, 40));
    var out = ease((T - T_OUT) / 2.6);
    var narrow = W / H < .9;
    cam.z = zNow - 3 * out;
    cam.x = 3 * out; cam.h = 1.25 + .4 * out; cam.yaw = (narrow ? .42 : .2) * out; cam.hy = (narrow ? .5 : .40) + (narrow ? .06 : .07) * out;
    var v = dt > 0 ? (zNow - lastZ) / dt : 0; lastZ = zNow;
    if (cam.z >= REVEAL_Z - .01 || T >= REVEAL_T) { revealAmt = ease((T - REVEAL_T) / .8); if (!world.classList.contains('is-fresh')) world.classList.add('is-fresh'); }
    // 입자
    parts.forEach(function (p) {
      var fall = { snow: .55, petal: .38, leaf: .5, mote: -.06 }[PAL.fx];
      p.y -= fall * dt; p.x += Math.sin(T * 1.3 + p.a * 5) * .35 * dt;
      if (p.y < 0 || p.y > 4.5 || p.z - cam.z < .6) spawn(p, true);
    });
    // 차 흔들림 · 기울기 · 귤 방향제
    var lat = v * v * curv(cam.z + 6);
    var bob = (Math.sin(T * 11) * .8 + Math.sin(T * 4.3) * .6) * Math.min(1, v / 10) * (1 - out);
    world.style.transform = 'translate3d(0,' + bob.toFixed(2) + 'px,0) rotate(' + (-lat * .55 * (1 - out)).toFixed(3) + 'deg)';
    var acc = -18 * th - 2.4 * om + 1.1 * lat + Math.sin(T * 9.7) * .9 * Math.min(1, v / 10);
    om += acc * dt; th += om * dt; th = Math.max(-.7, Math.min(.7, th));
    charm.style.transform = 'translateX(-50%) rotate(' + th.toFixed(3) + 'rad)';
    if (T >= T_OUT && !carEl.classList.contains('is-out')) carEl.classList.add('is-out');
    setCaption();
    if (T >= T_END && !ended) finish(true);
  };

  var finish = function (auto) {
    ended = true;
    $('end').hidden = false; $('skip').classList.add('is-gone');
    if (!auto || reduce) return;
    var bar = $('timer');
    bar.style.transitionDuration = AUTO_HOME + 's';
    requestAnimationFrame(function () { bar.classList.add('is-run'); });
    autoT = setTimeout(function () { location.href = 'index.html'; }, AUTO_HOME * 1000);
    var cancel = function (e) {
      if (e && e.target && e.target.closest && e.target.closest('#goHome')) return;
      clearTimeout(autoT); bar.classList.remove('is-run'); bar.style.transitionDuration = '0s';
      document.removeEventListener('pointerdown', cancel); document.removeEventListener('keydown', cancel);
    };
    document.addEventListener('pointerdown', cancel); document.addEventListener('keydown', cancel);
  };
  $('again').addEventListener('click', function () { location.href = 'drive.html' + location.search; });

  /* 한 장면씩: 실제 흐른 시간만큼 나아가요 (느린 휴대폰에서도 약 20초).
     한 번에 많이 흘렀으면 잘게 나눠 움직이고, 다른 창에 다녀온 것처럼 너무 길면 0.25초까지만. */
  var last = 0, slow = [];
  var frame = function (now) {
    var dt = last ? Math.min(.25, (now - last) / 1000) : 0; last = now;
    var n = Math.max(1, Math.ceil(dt / .05));
    for (var k = 0; k < n; k++) {
      if (PAUSE === null) T += dt / n * SPEED;
      step(dt / n);
    }
    draw();
    // 그리기가 느리면(초당 30장 아래) 화면 선명도를 한 단계 낮춰요: 2 → 1.5 → 1
    if (dt > 0 && DPR_MAX > 1 && (window.devicePixelRatio || 1) > 1) {
      slow.push(dt);
      if (slow.length >= 12) {
        slow.sort(function (x, y) { return x - y; });
        if (slow[6] > .034) { DPR_MAX = DPR_MAX > 1.5 ? 1.5 : 1; resize(); draw(); }
        slow = [];
      }
    }
    requestAnimationFrame(frame);
  };

  Promise.all(load).then(function () {
    resize(); noise = makeNoise();
    window.addEventListener('resize', resize);
    if (reduce) T = T_END + .1;
    else if (PAUSE !== null) T = PAUSE;
    // 멈춘 장면을 볼 때도 입자가 자리 잡도록 몇 걸음 미리
    lastZ = camZ(T);
    if (PAUSE !== null || reduce) { for (var k = 0; k < 30; k++) step(1 / 30); }
    if (reduce) { carEl.classList.add('is-out'); finish(false); }
    $('loading').classList.add('is-gone');
    requestAnimationFrame(frame);
  });
})();
