/* "Plumb" — an abstract line drawing of Jahi 1760 for TARC.
   tarcArt(p) builds the drawing at progress p (0..1) as a list of strokes.
   Stage idea: bamboo props hold up a bare frame; slabs settle; the form with its
   deep openings is drawn in; scaffold thins away; an orange plumb line drops last. */
(function (root) {
  // seeded random so the drawing is the same every time
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  var TH = -32 * Math.PI / 180, PH = 18 * Math.PI / 180;           // camera yaw and pitch
  var cT = Math.cos(TH), sT = Math.sin(TH), cP = Math.cos(PH), sP = Math.sin(PH);
  function P(x, y, z) {                                              // world metres -> screen
    var x1 = x * cT + z * sT, z1 = -x * sT + z * cT;
    var y2 = y * cP - z1 * sP;
    return [x1 * 22, -y2 * 22];
  }
  var L = 30, Dp = 12, FH = 3.4, N = 3, H = FH * N + 0.6;           // length, depth, floor height, floors, height to parapet
  var EB = 8, PJ = 2;                                                // end block width, projection
  var S = [];                                                        // strokes
  var FL = [];                                                       // shaded faces
  function seg(a, b, o) {                                            // a line, bowed very slightly like a drawn one
    var len = Math.hypot(b[0] - a[0], b[1] - a[1]), bow = o.bow == null ? (len > 40 ? len * 0.006 * (rb() < 0.5 ? -1 : 1) : 0) : o.bow;
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -(b[1] - a[1]) / (len || 1), ny = (b[0] - a[0]) / (len || 1);
    var c = [mx + nx * bow * 2, my + ny * bow * 2];
    curve([a, c, b], o);
  }
  function curve(q, o) {                                             // q: quadratic Bezier (3 pts) or polyline (more)
    var d, pts = [];
    if (q.length === 3) { d = 'M' + fmt(q[0]) + 'Q' + fmt(q[1]) + ' ' + fmt(q[2]);
      for (var i = 0; i <= 12; i++) { var t = i / 12, u = 1 - t; pts.push([u * u * q[0][0] + 2 * u * t * q[1][0] + t * t * q[2][0], u * u * q[0][1] + 2 * u * t * q[1][1] + t * t * q[2][1]]); } }
    else { d = 'M' + q.map(fmt).join('L'); pts = q; }
    S.push({ d: d, pts: pts, t0: o.t0, t1: o.t1, f0: o.f0, f1: o.f1, fe: o.fe || 0, w: o.w || 1, k: o.k || 'ink', op: o.op == null ? 1 : o.op });
  }
  function fmt(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  function face(pts3, o) { FL.push({ pts: pts3.map(function (p) { return P.apply(null, p); }), t0: o.t0, t1: o.t1, op: o.op, g: o.g || 'gd' }); }
  function L3(p1, p2, o, ext) {                                      // 3D line with sketch overshoot
    var a = P.apply(null, p1), b = P.apply(null, p2);
    if (ext) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, e = ext / d; a = [a[0] - dx * e, a[1] - dy * e]; b = [b[0] + dx * e, b[1] + dy * e]; }
    seg(a, b, o);
  }
  function stag(o, i, n, span) { var s = span || 0.12; var k = n > 1 ? i / (n - 1) : 0; return { t0: o.t0 + k * s, t1: o.t1 + k * s, f0: o.f0, f1: o.f1, w: o.w, k: o.k, op: o.op }; }
  var r = rng(1760), rb = rng(61);

  // 0. soft ground contours: the site as a slight rise, drawn as rings
  [19, 22.5, 26].forEach(function (R, i) {
    var q = []; for (var j = 0; j <= 72; j++) { var a = j / 72 * Math.PI * 2, w = 1 + 0.06 * Math.sin(a * 3 + i);
      q.push(P(15 + Math.cos(a) * R * 1.0 * w, -0.05 * i, -5 + Math.sin(a) * R * 0.62 * w)); }
    curve(q, { t0: 0.0 + i * 0.02, t1: 0.16 + i * 0.02, w: 0.5, k: 'faint', op: 1 - i * 0.18 });
  });
  // 1. ground datum and setting-out lines
  L3([-6, 0, 6], [L + 8, 0, 6], { t0: 0.00, t1: 0.10, w: 0.6, k: 'mute' });
  for (var g = 0; g < 7; g++) L3([-4 + g * 6, 0, 8], [-4 + g * 6 + 2, 0, -Dp - 6], { t0: 0.02 + g * 0.01, t1: 0.12 + g * 0.01, w: 0.5, k: 'faint' });

  // 2. columns of the bare frame
  var cx = [0, 3.75, 7.5, 11.25, 15, 18.75, 22.5, 26.25, 30], cz = [0, -6, -12];
  var ci = 0;
  cx.forEach(function (x) { cz.forEach(function (z) {
    var zf = (x <= EB || x >= L - EB) && z === 0 ? PJ : z;
    L3([x, 0, zf], [x, H - 0.6, zf], stag({ t0: 0.04, t1: 0.20, f0: 0.56, f1: 0.72, w: 1 }, ci++, 27, 0.10)); S[S.length - 1].fe = 0.12;
  }); });

  // 3. bamboo props: a dense, leaning forest under every slab (tradition holding up the new)
  for (var lv = 0; lv < N; lv++) {
    var y0 = lv * FH, y1 = (lv + 1) * FH - 0.25, n = 46;
    for (var i = 0; i < n; i++) {
      var x = 0.4 + r() * (L - 0.8), z = -0.5 - r() * (Dp - 1);
      if ((x < EB || x > L - EB) && r() < 0.4) z = PJ - 0.3 - r() * 1.6;
      var lean = (r() - 0.5) * 1.1, lean2 = (r() - 0.5) * 0.6;
      L3([x, y0, z], [x + lean, y1, z + lean2], { t0: 0.06 + lv * 0.05 + r() * 0.06, t1: 0.20 + lv * 0.05 + r() * 0.06, f0: 0.50 + r() * 0.06, f1: 0.70 + r() * 0.06, w: 0.55, k: 'mute', op: 0.85 });
    }
  }

  // plan outline of a floor (with the projecting end blocks)
  var plan = [[0, PJ], [EB, PJ], [EB, 0], [L - EB, 0], [L - EB, PJ], [L, PJ], [L, -Dp], [0, -Dp]];
  function ring(y, o, ext) { for (var i = 0; i < plan.length; i++) { var a = plan[i], b = plan[(i + 1) % plan.length]; L3([a[0], y, a[1]], [b[0], y, b[1]], o, ext); } }

  // 4. slabs settle, floor by floor, each with a thickness line
  for (var s = 1; s <= N; s++) {
    var y = s * FH, o = { t0: 0.16 + s * 0.05, t1: 0.34 + s * 0.05, w: 1.1 };
    ring(y, o, 6); ring(y - 0.25, { t0: o.t0 + 0.03, t1: o.t1 + 0.03, w: 0.5, k: 'mute' });
  }
  ring(0, { t0: 0.14, t1: 0.30, w: 1 }, 6);

  // 5. the form: walls, parapet, side faces (visible ones only)
  var F = { t0: 0.46, t1: 0.66, w: 1.3 };
  function face4(a, b, c, d, o) { L3(a, b, o, 4); L3(b, c, o, 4); L3(c, d, o, 4); L3(d, a, o, 4); }
  face4([0, 0, PJ], [EB, 0, PJ], [EB, H, PJ], [0, H, PJ], F);                       // left block front
  face4([L - EB, 0, PJ], [L, 0, PJ], [L, H, PJ], [L - EB, H, PJ], stag(F, 1, 3, 0.05)); // right block front
  face4([L, 0, PJ], [L, 0, -Dp], [L, H, -Dp], [L, H, PJ], stag(F, 2, 3, 0.05));       // right side
  L3([EB, 0, PJ], [EB, 0, 0], F); L3([EB, H, PJ], [EB, H, 0], F); L3([EB, 0, 0], [EB, H, 0], F); // left block return into the recess
  L3([EB, H, 0], [L - EB, H, 0], F); L3([EB, 0, 0], [L - EB, 0, 0], F);              // recessed middle, top and base
  L3([0, H, PJ], [0, H, -Dp], F); L3([0, H, -Dp], [L, H, -Dp], F);                   // roof back edges
  // parapet inner line
  var pi = 0.35; L3([pi, H - 0.15, PJ - pi], [EB - pi, H - 0.15, PJ - pi], { t0: 0.6, t1: 0.7, w: 0.5, k: 'mute' });
  L3([L - EB + pi, H - 0.15, PJ - pi], [L - pi, H - 0.15, PJ - pi], { t0: 0.6, t1: 0.7, w: 0.5, k: 'mute' });
  // floor lines on the facades
  for (var f = 1; f < N; f++) {
    L3([0, f * FH, PJ], [EB, f * FH, PJ], { t0: 0.55, t1: 0.68, w: 0.5, k: 'mute' });
    L3([L - EB, f * FH, PJ], [L, f * FH, PJ], { t0: 0.56, t1: 0.69, w: 0.5, k: 'mute' });
    L3([L, f * FH, PJ], [L, f * FH, -Dp], { t0: 0.57, t1: 0.70, w: 0.5, k: 'mute' });
  }

  // 5b. shading: light from the front left, so the right side and the recess take the shade
  face([[0, 0, PJ], [EB, 0, PJ], [EB, H, PJ], [0, H, PJ]], { t0: 0.56, t1: 0.72, op: 0.55, g: 'gl' });          // lit fronts: a whisper of tone at the foot
  face([[L - EB, 0, PJ], [L, 0, PJ], [L, H, PJ], [L - EB, H, PJ]], { t0: 0.57, t1: 0.73, op: 0.55, g: 'gl' });
  face([[EB, 0, 0], [L - EB, 0, 0], [L - EB, H, 0], [EB, H, 0]], { t0: 0.58, t1: 0.74, op: 0.7, g: 'gl' });         // recessed middle sits a shade deeper
  face([[L, 0, PJ], [L, 0, -Dp], [L, H, -Dp], [L, H, PJ]], { t0: 0.56, t1: 0.72, op: 1, g: 'gs' });                // shadow side, soft gradient
  face([[EB, 0, 0], [EB + 1.8, 0, 0], [EB + 1.8, H, 0], [EB, H, 0]], { t0: 0.58, t1: 0.74, op: 0.9, g: 'gr' });       // left block's shadow on the recess
  face([[EB, H, PJ], [EB, H, 0], [L - EB, H, 0], [L - EB, H, PJ]], { t0: 0.6, t1: 0.74, op: 0.5, g: 'gr' });
  face([[L, 0, PJ], [L + 7, 0, PJ - 4], [L + 7, 0, -Dp - 4], [L, 0, -Dp]], { t0: 0.6, t1: 0.78, op: 0.9, g: 'gg' });  // cast shadow on the ground
  if (0) for (var hz = PJ - 0.5; hz > -Dp; hz -= 0.75) L3([L, 0.15, hz], [L, H - 0.15, hz], { t0: 0.62 + (PJ - hz) * 0.004, t1: 0.72 + (PJ - hz) * 0.004, w: 0.35, k: 'mute', op: 0.45, bow: 0 });
  for (var gs = 0; gs < 9; gs++) { var gz = PJ - 0.8 - gs * 1.8; L3([L + 0.4, 0, gz], [L + 6.2, 0, gz - 3.6], { t0: 0.66, t1: 0.78, w: 0.35, k: 'mute', op: 0.35, bow: 0 }); }
  // 6. deep punched openings with pencil hatching
  function opening(u0, u1, v0, v1, plane, depth, t) {   // plane: 'front@z' or 'side@x'
    function at(u, v, d) { return plane.k === 'z' ? [u, v, plane.c - d] : [plane.c - d, v, u]; }
    var o = { t0: t, t1: t + 0.08, w: 1 };
    L3(at(u0, v0, 0), at(u1, v0, 0), o); L3(at(u1, v0, 0), at(u1, v1, 0), o); L3(at(u1, v1, 0), at(u0, v1, 0), o); L3(at(u0, v1, 0), at(u0, v0, 0), o);
    face([at(u0, v0, 0), at(u1, v0, 0), at(u1, v1, 0), at(u0, v1, 0)], { t0: t + 0.06, t1: t + 0.16, op: depth > 1 ? 1 : 0.6, g: 'go' });
    var oi = { t0: t + 0.04, t1: t + 0.12, w: 0.6, k: 'mute' };
    L3(at(u0, v1, 0), at(u0, v1, depth), oi); L3(at(u0, v0, 0), at(u0, v0, depth), oi);
    L3(at(u0, v1, depth), at(u1, v1, depth), oi); L3(at(u0, v1, depth), at(u0, v0, depth), oi);
    var step = 0.32, c0 = u0 - v1, c1 = u1 - v0;                   // 45° hatch clipped to the opening
    for (var c = c0 + step; c < c1; c += step) {
      var pa = [Math.max(u0, c + v0), 0], pb = [Math.min(u1, c + v1), 0];
      pa[1] = pa[0] - c; pb[1] = pb[0] - c;
      if (pb[0] - pa[0] > 0.05) L3(at(pa[0], pa[1], 0), at(pb[0], pb[1], 0), { t0: t + 0.10, t1: t + 0.18, w: 0.45, k: 'mute', op: 0.8 });
    }
  }
  var ot = 0.58;
  for (var fl = 0; fl < N; fl++) {
    var b = fl * FH, q = fl * 0.015;
    opening(1.2, 4.6, b + 0.9, b + 2.6, { k: 'z', c: PJ }, 0.5, ot + q);           // left block: wide window
    opening(5.6, 6.8, b + 1.3, b + 2.4, { k: 'z', c: PJ }, 0.5, ot + q + 0.01);    // and a small one
    opening(L - 6.8, L - 5.6, b + 1.3, b + 2.4, { k: 'z', c: PJ }, 0.5, ot + q + 0.02);
    opening(L - 4.6, L - 1.2, b + 0.9, b + 2.6, { k: 'z', c: PJ }, 0.5, ot + q + 0.03);
    // recessed middle: three deep bays, the centre one an open void
    var bays = fl === 0 ? [[9.2, 11.6], [12.8, 17.2], [18.4, 20.8]] : [[9.0, 12.2], [13.2, 16.8], [17.8, 21.0]];
    bays.forEach(function (bb, j) { opening(bb[0], bb[1], b + (fl === 0 && j === 1 ? 0.0 : 0.7), b + 2.7, { k: 'z', c: 0 }, 1.4, ot + q + 0.03 + j * 0.01); });
    opening(-Dp + 2, -Dp + 4.2, b + 1.2, b + 2.4, { k: 'x', c: L }, 0.5, ot + q + 0.05);  // side windows
    opening(-6.5, -4.3, b + 1.2, b + 2.4, { k: 'x', c: L }, 0.5, ot + q + 0.06);
  }

  // 7. scaffold: a fine cage in front of the facade that thins away
  var Z = PJ + 1.1, sc = { w: 0.5, k: 'mute', op: 0.9 }, si = 0;
  for (var sx = -1; sx <= L + 1; sx += 2.6) { L3([sx, 0, Z], [sx, H + 1.6, Z], { t0: 0.30 + (si % 7) * 0.01, t1: 0.46 + (si % 7) * 0.01, f0: 0.74 + (si % 5) * 0.03, f1: 0.88 + (si % 5) * 0.03, w: 0.5, k: 'mute' }); si++; }
  for (var sy = 1.6; sy <= H + 1; sy += 1.7) L3([-1.6, sy, Z], [L + 1.6, sy, Z], { t0: 0.34, t1: 0.50, f0: 0.72 + sy * 0.008, f1: 0.86 + sy * 0.008, w: 0.5, k: 'mute' });
  for (var bx = -1; bx < L; bx += 5.2) L3([bx, 0.2, Z], [bx + 5.2, 6.8, Z], { t0: 0.38, t1: 0.52, f0: 0.70, f1: 0.84, w: 0.45, k: 'mute' });
  for (var sz = PJ; sz >= -Dp - 1; sz -= 2.8) L3([L + 1.1, 0, sz], [L + 1.1, H + 1.2, sz], { t0: 0.34, t1: 0.48, f0: 0.76, f1: 0.90, w: 0.5, k: 'mute' });

  // 8. level datums on the left, like a section mark
  for (var d = 0; d <= N; d++) L3([-3.2, d * FH, PJ], [-1.8, d * FH, PJ], { t0: 0.20 + d * 0.02, t1: 0.28 + d * 0.02, w: 0.6, k: 'mute' });
  L3([-2.5, 0, PJ], [-2.5, N * FH, PJ], { t0: 0.18, t1: 0.36, w: 0.5, k: 'mute' });

  // 9. one orange thread carries the story: it rises from below as the first setting-out line,
  //    curves in under the building, and ends as the plumb line, built true the first time
  var top = P(15, H + 1.9, 0.6), B = P(15, 1.0, 0.6), S0 = [B[0] - 250, B[1] + 175];
  var c1 = [S0[0] + 30, S0[1] - 150], c2 = [B[0] + 10, B[1] + 150], th = [];
  for (var ti = 0; ti <= 40; ti++) { var t = ti / 40, u = 1 - t;
    th.push([u*u*u*S0[0] + 3*u*u*t*c1[0] + 3*u*t*t*c2[0] + t*t*t*B[0], u*u*u*S0[1] + 3*u*u*t*c1[1] + 3*u*t*t*c2[1] + t*t*t*B[1]]); }
  var rib = th.slice(0, 34).map(function (p, i) { var w = 3.2 * Math.sin(i / 33 * Math.PI); return [p[0] + w, p[1] + w * 0.4]; });
  curve(rib, { t0: 0.04, t1: 0.40, w: 0.5, k: 'or', op: 0.45 });                    // the ribbon's far edge
  curve(th.concat([top]), { t0: 0.02, t1: 0.97, w: 1.1, k: 'or' });               // the thread itself
  seg(P(13.6, H + 1.9, 0.6), P(16.4, H + 1.9, 0.6), { t0: 0.90, t1: 0.95, w: 1.2, k: 'or', bow: 0 });
  var dd = 7;
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (v, i, A) { var w = A[(i + 1) % 4]; seg([B[0] + v[0] * dd, B[1] + v[1] * dd + dd], [B[0] + w[0] * dd, B[1] + w[1] * dd + dd], { t0: 0.95, t1: 1.0, w: 1.3, k: 'or', bow: 0 }); });

  // bounds for the viewBox
  var xs = [], ys = []; S.forEach(function (s) { s.pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
  var pad = 24, vb = [Math.min.apply(0, xs) - pad, Math.min.apply(0, ys) - pad, 0, 0];
  vb[2] = Math.max.apply(0, xs) + pad - vb[0]; vb[3] = Math.max.apply(0, ys) + pad - vb[1];

  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function state(s, p) {                     // how much of the stroke is drawn, and how visible
    var k = cl((p - s.t0) / (s.t1 - s.t0)); k = k * k * (3 - 2 * k);
    var o = s.op; if (s.f0 != null) o *= 1 - (1 - s.fe) * cl((p - s.f0) / (s.f1 - s.f0));
    return [k, o];
  }
  function fstate(fc, p) { var k = cl((p - fc.t0) / (fc.t1 - fc.t0)); return fc.op * k; }
  root.tarcArt = { strokes: S, faces: FL, viewBox: vb.map(function (v) { return Math.round(v); }).join(' '), state: state, fstate: fstate,
    mount: function (el) {                   // live, scroll-driven version; returns draw(p)
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), lines = [], fills = [];
      svg.setAttribute('viewBox', this.viewBox); svg.setAttribute('class', 'plumb'); svg.setAttribute('role', 'img'); svg.setAttribute('fill', 'none');
      svg.setAttribute('aria-label', 'Line drawing of the Jahi 1760 building rising from its bamboo props, with an orange plumb line');
      var defs = document.createElementNS(ns, 'defs');            // soft pencil tone: gradients in the ink colour
      defs.innerHTML = [['gl', 0, 0, 0, 1, 0, .07], ['gs', 0, 0, 1, 1, .10, .22], ['gr', 0, 0, 1, 0, .16, 0], ['gg', 0, 0, 1, 1, .16, 0], ['go', 0, 0, 0, 1, .24, .08], ['gd', 0, 0, 0, 1, .1, .1]]
        .map(function (g) { return '<linearGradient id="tp-' + g[0] + '" x1="' + g[1] + '" y1="' + g[2] + '" x2="' + g[3] + '" y2="' + g[4] + '"><stop offset="0" style="stop-color:var(--tp-shade,#303030);stop-opacity:' + g[5] + '"/><stop offset="1" style="stop-color:var(--tp-shade,#303030);stop-opacity:' + g[6] + '"/></linearGradient>'; }).join('');
      svg.appendChild(defs);
      var gf = document.createElementNS(ns, 'g'); svg.appendChild(gf);
      FL.forEach(function (fc) { var pg = document.createElementNS(ns, 'polygon'); pg.setAttribute('points', fc.pts.map(fmt).join(' ')); pg.setAttribute('fill', 'url(#tp-' + fc.g + ')'); pg.style.opacity = 0; gf.appendChild(pg); fills.push(pg); });
      S.forEach(function (s) { var l = document.createElementNS(ns, 'path'); l.setAttribute('d', s.d); l.setAttribute('pathLength', '1'); l.setAttribute('class', 'k-' + s.k);
        l.setAttribute('stroke-width', s.w); l.style.strokeDasharray = '1 1'; l.style.strokeDashoffset = 1; svg.appendChild(l); lines.push(l); });
      el.appendChild(svg);
      var last = -1;
      return function draw(p) { if (Math.abs(p - last) < 0.002) return; last = p;
        for (var i = 0; i < S.length; i++) { var st = state(S[i], p), l = lines[i];
          if (st[0] <= 0 || st[1] <= 0.01) { if (l.style.display !== 'none') l.style.display = 'none'; continue; }
          l.style.display = ''; l.style.strokeDashoffset = (1 - st[0]).toFixed(3); l.style.opacity = st[1].toFixed(2); }
        for (var j = 0; j < FL.length; j++) fills[j].style.opacity = fstate(FL[j], p).toFixed(3);
      };
    } };
})(typeof window !== 'undefined' ? window : globalThis);
