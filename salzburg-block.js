function buildSalzburg() {
  var h = findHall('salzburg'), ctx = newCtx(h), m = ctx.mats;
  var W = 54, D = 46, H = 20;

  bx(ctx, W, 0.25, D, m.floor, 0, -0.12, 0);
  var shellMat = m.wall.clone(); shellMat.side = T.BackSide;
  var shell = new T.Mesh(new T.BoxGeometry(W, H, D), shellMat);
  shell.position.y = H / 2; ctx.root.add(shell);
  bx(ctx, W - 8, 0.05, D - 9, m.carpet, 0, 0.04, 1);

  /* 석조 하부 띠 + 목재 음향 패널 */
  bx(ctx, 0.4, 3.2, D - 1, m.wall, -W / 2 + 0.2, 1.6, 0);
  bx(ctx, 0.4, 3.2, D - 1, m.wall, W / 2 - 0.2, 1.6, 0);
  bx(ctx, W - 2, 3.2, 0.4, m.wall, 0, 1.6, -D / 2 + 0.2);
  bx(ctx, W - 2, 3.2, 0.4, m.wall, 0, 1.6, D / 2 - 0.2);
  for (var pz = -21; pz <= 22; pz += 2.4) {
    [-W / 2 + 0.28, W / 2 - 0.28].forEach(function (x) {
      bx(ctx, 0.34, 11, 0.46, m.wood, x, 9, pz);
      bx(ctx, 0.5, 0.18, 0.62, m.gold, x, 14.55, pz);
    });
  }
  for (var px2 = -W / 2 + 3; px2 <= W / 2 - 3; px2 += 2.4) {
    bx(ctx, 0.46, 11, 0.34, m.wood, px2, 9, D / 2 - 0.28);
  }

  /* 천장 — 목재 슬랫 + 빛 홈 */
  bx(ctx, W, 0.3, D, m.woodDark, 0, H - 0.15, 0);
  for (var cz2 = -21; cz2 <= 21; cz2 += 3.2) bx(ctx, W - 2, 0.28, 0.5, m.wood, 0, H - 0.46, cz2);
  var coveMat = new T.MeshStandardMaterial({
    color: 0xffe8c8, emissive: 0xffd39a, emissiveIntensity: 1.0, roughness: 0.5
  });
  ctx.glowMats.push(coveMat);
  [-22, -11, 0, 11, 22].forEach(function (xx) {
    var c = new T.Mesh(new T.BoxGeometry(0.45, 0.12, D - 8), coveMat);
    c.position.set(xx, H - 0.62, 0); ctx.root.add(c);
  });
  houseLight(ctx, [0, 15.5, 6], 1.3, 46, 0xffe0b8);
  houseLight(ctx, [0, 14.5, -12], 1.0, 34, 0xffdcb0);

  /* 무대 — 세계에서 가장 넓은 축에 드는 30m 폭 */
  bx(ctx, 30, 0.9, 14, m.stage, 0, 0.45, -12.6);
  bx(ctx, 30.05, 0.62, 8.6, m.stage, 0, 1.0, -15.6);
  bx(ctx, 30.2, 0.16, 0.18, m.woodDark, 0, 1.34, -5.52);
  bx(ctx, 30.4, 0.1, 0.3, m.brass, 0, 1.3, -5.44);
  /* 프로시니엄 — 석조 기둥과 황금 테두리 */
  [-16.6, 16.6].forEach(function (x) {
    bx(ctx, 2.4, 13.4, 2.0, m.wall, x, 6.7, -5.2);
    bx(ctx, 3.0, 0.5, 2.5, m.gold, x, 13.5, -5.2);
    bx(ctx, 2.6, 0.45, 2.1, m.woodDark, x, 0.24, -5.2);
  });
  bx(ctx, 35.8, 2.2, 2.2, m.wall, 0, 11.6, -5.2);
  bx(ctx, 36.2, 0.3, 2.5, m.gold, 0, 12.85, -5.2);
  bx(ctx, 36.6, 0.16, 0.2, m.brass, 0, 10.4, -5.2);

  /* 무대 뒤 목재 반사판 (오케스트라 셸) */
  bx(ctx, 30, 13.5, 0.8, m.woodDark, 0, 7.4, -19.9);
  for (var rz = -14.2; rz <= -8; rz += 1.55) {
    bx(ctx, 29.4, 0.4, 0.3, m.wood, 0, 12.4, rz);
  }
  sBox(ctx, 30.4, 0.4, 1.2, m.gold, 0, 14.2, -19.7);
  for (var rx = -14.4; rx <= 14.4; rx += 2.4) {
    sBox(ctx, 0.34, 12, 0.5, m.wood, rx, 6.2, -19.4);
  }

  /* 오케스트라 */
  orchestra(ctx, { z: -12.4, y: 1.3, half: 12.4, depth: 2.6, rowGap: 1.12 });

  /* 부채꼴 계단식 객석 */
  var pts = [];
  for (var r = 0; r < 21; r++) {
    var pz = -3.9 + r * 1.02;
    var halfw = 8.2 + r * 0.66;
    var py = 0.06 + r * 0.115;
    var n = Math.round(halfw * 1.85);
    for (var i = 0; i < n; i++) {
      var t = (i - (n - 1) / 2) / ((n - 1) || 1);
      var px = t * halfw * 2;
      if (Math.abs(px) < 0.55) continue;
      pts.push({ x: px, y: py, z: pz, ry: Math.PI });
    }
  }
  seats(ctx, pts, { fill: 0.8, clear: [[0, 6, 3.4]] });

  /* 후면 발코니 */
  bx(ctx, W - 7, 0.4, 5.6, m.wood, 0, 7.6, 16.6);
  bx(ctx, W - 7, 0.95, 0.14, m.brass, 0, 8.2, 13.9);
  var bpts = [];
  for (var br = 0; br < 3; br++) {
    for (var bi = 0; bi < 28; bi++) {
      bpts.push({ x: -19.5 + bi * 1.45, y: 7.8, z: 15 + br * 0.95, ry: Math.PI });
    }
  }
  seats(ctx, bpts, { fill: 0.72, clear: [[0, 16.6, 3.0]] });
  houseLight(ctx, [0, 9.4, 16], 0.55, 24, 0xffdcae);

  /* 금장 몰딩 · 계단 안전등 · 발조명 */
  sBox(ctx, 0.34, 0.3, D - 2, m.gold, -W / 2 + 0.2, 15.1, 0);
  sBox(ctx, 0.34, 0.3, D - 2, m.gold, W / 2 - 0.2, 15.1, 0);
  sBox(ctx, W - 2, 0.3, 0.34, m.gold, 0, 15.1, D / 2 - 0.2);
  var lights = [];
  for (var sr = 0; sr < 21; sr += 2) {
    var hw = 8.2 + sr * 0.66 + 0.3;
    lights.push({ p: [-hw, 0.12 + sr * 0.115, -3.9 + sr * 1.02], r: [0, Math.PI, 0] });
    lights.push({ p: [hw, 0.12 + sr * 0.115, -3.9 + sr * 1.02], r: [0, Math.PI, 0] });
  }
  stepLights(ctx, lights);
  var foot = [];
  for (var f = 0; f < 30; f++) foot.push({ p: [-14.5 + f, 1.36, -5.6], r: [0, 0, 0] });
  stepLights(ctx, foot);
  /* 발코니 난간 동자 */
  for (var bk = 0; bk < 24; bk++) sCyl(ctx, 0.035, 0.045, 0.78, 6, m.brass, -22.5 + bk * 1.9, 8.0, 13.9);

  beam(ctx, [0, 16.5, -2], [0, 1.8, -12.4], 0.4, 5.2, 0xffdca8, 0.05);
  beam(ctx, [-8, 15.5, -3], [-5, 1.8, -12.4], 0.28, 3.0, 0xffe2b4, 0.04);
  beam(ctx, [8, 15.5, -3], [5, 1.8, -12.4], 0.28, 3.0, 0xffe2b4, 0.04);
  spot(ctx, [0, 15.5, -1], [0, 2.0, -12.4], 1.35, 0.62, true);
  spot(ctx, [-11, 13, -6], [0, 2.0, -12.4], 0.5, 0.75);
  spot(ctx, [11, 13, -6], [0, 2.0, -12.4], 0.5, 0.75);
  return ctx;
}
