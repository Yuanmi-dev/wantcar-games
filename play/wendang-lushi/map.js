/* 穩當路試：由下往上爬的 S 型蜿蜒關卡地圖（18 關＋終點無限模式／每日挑戰），風格與綠燈放行一致 */
(function () {
  "use strict";
  const N = 18;
  const W = 390, H = 2800;
  // 節點座標（由下往上）：1～18 關，再往上是終點兩座地標（無限模式、每日挑戰）
  const STEP = 118, Y0 = 2660;
  const NODES = [];
  for (let i = 0; i < N; i++) NODES.push([i % 2 === 0 ? 104 : 286, Y0 - i * STEP]);
  const TOP = NODES[N - 1];
  const FORK = [195, TOP[1] - 84];
  const LM = { endless: [108, FORK[1] - 140], daily: [282, FORK[1] - 140] };

  function DY(y) { return y; }
  function roadPath() {
    let d = "M195 " + (Y0 + 82) + " C195 " + (Y0 + 46) + " 104 " + (Y0 + 42) + " 104 " + Y0;
    for (let i = 0; i < NODES.length - 1; i++) {
      const a = NODES[i], b = NODES[i + 1];
      const my = (a[1] + b[1]) / 2;
      d += " C" + a[0] + " " + my + " " + b[0] + " " + my + " " + b[0] + " " + b[1];
    }
    const a = NODES[N - 1], my = (a[1] + FORK[1]) / 2;
    d += " C" + a[0] + " " + my + " " + FORK[0] + " " + my + " " + FORK[0] + " " + FORK[1];
    return d;
  }
  function branch(to) {
    const my = (FORK[1] + to[1]) / 2 + 8;
    return "M" + FORK[0] + " " + FORK[1] + " C" + FORK[0] + " " + my + " " + to[0] + " " + (to[1] + 60) + " " + to[0] + " " + (to[1] + 30);
  }

  // ---------- 小裝飾 ----------
  function sh(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#5a4636" opacity=".13"/>'; }
  function tree(x, y, s, fruit) {
    s = s || 1;
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">';
    o += sh(4, 3, 26, 8);
    o += '<rect x="-5" y="-26" width="10" height="28" rx="4" fill="#9a6a45"/><rect x="-5" y="-26" width="4" height="28" rx="2" fill="#b07d52"/>';
    o += '<circle cx="-15" cy="-36" r="18" fill="#6fb85a"/><circle cx="15" cy="-36" r="18" fill="#6fb85a"/><circle cx="0" cy="-50" r="21" fill="#7cc466"/>';
    o += '<circle cx="-15" cy="-39" r="15" fill="#83cf6c"/><circle cx="14" cy="-39" r="15" fill="#83cf6c"/><circle cx="0" cy="-53" r="18" fill="#8ed676"/>';
    o += '<ellipse cx="-7" cy="-60" rx="8" ry="5" fill="#a8e38e" opacity=".8"/>';
    if (fruit) { const c = fruit === "orange" ? "#f4a04a" : "#f07a6a"; [[-14, -40], [12, -36], [2, -52], [-4, -30], [16, -48]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="' + c + '"/><circle cx="' + (p[0] - 1) + '" cy="' + (p[1] - 1.2) + '" r="1.2" fill="#fff" opacity=".6"/>'; }); }
    return o + "</g>";
  }
  function bush(x, y, s, flowers) {
    s = s || 1;
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">' + sh(2, 2, 20, 6);
    o += '<ellipse cx="0" cy="-9" rx="20" ry="12" fill="#74bf5e"/><ellipse cx="-8" cy="-13" rx="11" ry="8" fill="#86cf6c"/><ellipse cx="8" cy="-12" rx="10" ry="7" fill="#86cf6c"/>';
    if (flowers) { const cs = ["#f7a8c0", "#fff4d6", "#f9d36b", "#f7a8c0", "#ffffff"]; [[-12, -12], [-3, -17], [7, -14], [13, -8], [-7, -6]].forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + cs[i] + '"/>'; }); }
    return o + "</g>";
  }
  function flowers(x, y, s) {
    s = s || 1;
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">';
    const cs = ["#f59ab4", "#fff7e0", "#f6c85a", "#f2a07a", "#ffffff"];
    [[0, 0], [11, -4], [20, 2], [6, 7], [16, 9], [-8, 5]].forEach(function (p, i) {
      o += '<path d="M' + p[0] + ' ' + p[1] + ' v7" stroke="#5fa84f" stroke-width="1.6"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="' + cs[i % 5] + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#f0a93a"/>';
    });
    return o + "</g>";
  }
  function house(x, y, s, roof) {
    s = s || 1; roof = roof || "#e8826a";
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">' + sh(4, 3, 42, 9);
    o += '<rect x="-34" y="-46" width="68" height="46" rx="6" fill="#fff1d6"/><rect x="16" y="-46" width="18" height="46" rx="6" fill="#f1dfbf"/>';
    o += '<path d="M-42 -42 L0 -76 L42 -42 Q44 -38 38 -38 L-38 -38 Q-44 -38 -42 -42Z" fill="' + roof + '"/>';
    o += '<path d="M-42 -42 L0 -76 L0 -38 L-38 -38 Q-44 -38 -42 -42Z" fill="#fff" opacity=".13"/>';
    o += '<path d="M-36 -40 L36 -40" stroke="#c9654f" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
    o += '<rect x="-8" y="-26" width="16" height="26" rx="7" fill="#a8704a"/><circle cx="4" cy="-13" r="1.6" fill="#ffe6a8"/>';
    o += '<rect x="-27" y="-32" width="14" height="13" rx="4" fill="#9fd3ea" stroke="#fffaf0" stroke-width="2"/><rect x="13" y="-32" width="14" height="13" rx="4" fill="#9fd3ea" stroke="#fffaf0" stroke-width="2"/>';
    o += '<rect x="-3" y="-70" width="7" height="12" rx="2" fill="#d9c3a3"/>';
    return o + "</g>";
  }
  function lamp(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">' + sh(2, 1, 9, 3) +
      '<rect x="-2.5" y="-52" width="5" height="52" rx="2.5" fill="#6d7a6a"/><rect x="-7" y="-3" width="14" height="4" rx="2" fill="#5d6a5a"/>' +
      '<circle cx="0" cy="-56" r="11" fill="#ffe7a0" opacity=".35"/><circle cx="0" cy="-56" r="6.5" fill="#fff3c4" stroke="#6d7a6a" stroke-width="2"/><path d="M-7 -63 h14 l-3 -4 h-8z" fill="#6d7a6a"/></g>';
  }
  function bench(x, y, s, flip) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + sh(2, 2, 24, 5) +
      '<rect x="-22" y="-12" width="44" height="6" rx="3" fill="#c98f5c"/><rect x="-22" y="-24" width="44" height="5" rx="2.5" fill="#d9a06a"/><rect x="-22" y="-18" width="44" height="4" rx="2" fill="#d9a06a"/>' +
      '<rect x="-18" y="-22" width="3.5" height="22" rx="1.5" fill="#6f7a66"/><rect x="14.5" y="-22" width="3.5" height="22" rx="1.5" fill="#6f7a66"/></g>';
  }
  function signalDeco(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">' + sh(2, 1, 9, 3) +
      '<rect x="-2.5" y="-46" width="5" height="46" rx="2.5" fill="#7b7468"/><rect x="-9" y="-76" width="18" height="34" rx="7" fill="#5f6b5a"/>' +
      '<circle cx="0" cy="-68" r="4.2" fill="#f28b7d"/><circle cx="0" cy="-59" r="4.2" fill="#f6d36f"/><circle cx="0" cy="-50" r="4.2" fill="#8fdca2"/>' +
      '<circle cx="0" cy="-50" r="7" fill="#8fdca2" opacity=".35"/></g>';
  }
  function crosswalk(x, y, rot) {
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') rotate(' + (rot || 0) + ')">';
    for (let i = -3; i <= 3; i++) o += '<rect x="' + (i * 7 - 2.2) + '" y="-16" width="4.4" height="32" rx="1.5" fill="#fffaf0" opacity=".9"/>';
    return o + "</g>";
  }
  function carDeco(x, y, s, color, rot) {
    s = s || 1; color = color || "#f2a07a";
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')">' + sh(2, 3, 22, 6);
    o += '<circle cx="-12" cy="0" r="5" fill="#4f4740"/><circle cx="12" cy="0" r="5" fill="#4f4740"/>';
    o += '<rect x="-22" y="-13" width="44" height="13" rx="6" fill="' + color + '"/>';
    o += '<path d="M-13 -12 Q-11 -24 0 -24 Q12 -24 14 -12Z" fill="' + color + '"/><path d="M-10 -13 Q-8 -21 0 -21 L0 -13Z" fill="#cfeaf5"/><path d="M3 -21 Q10 -21 11 -13 L3 -13Z" fill="#cfeaf5"/>';
    o += '<circle cx="20" cy="-7" r="2.2" fill="#fff3c4"/><rect x="-22" y="-4" width="44" height="3" fill="#fff" opacity=".25"/>';
    return o + "</g>";
  }
  function mailbox(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">' + sh(1, 1, 8, 3) + '<rect x="-2" y="-18" width="4" height="18" fill="#8a6a4a"/><rect x="-9" y="-30" width="18" height="13" rx="6" fill="#e97f6a"/><rect x="-5" y="-25" width="10" height="2" rx="1" fill="#fff4e0"/></g>';
  }
  function fence(x, y, n, s) {
    s = s || 1;
    let o = '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')">';
    o += '<rect x="0" y="-15" width="' + (n * 12) + '" height="3" rx="1.5" fill="#f4e6cc"/><rect x="0" y="-8" width="' + (n * 12) + '" height="3" rx="1.5" fill="#f4e6cc"/>';
    for (let i = 0; i <= n; i++) o += '<rect x="' + (i * 12 - 1.5) + '" y="-20" width="4" height="20" rx="2" fill="#fff6e4"/>';
    return o + "</g>";
  }
  function cloud(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + DY(y) + ') scale(' + s + ')" opacity=".85"><ellipse cx="0" cy="0" rx="26" ry="11" fill="#fffdf6"/><circle cx="-8" cy="-6" r="11" fill="#fffdf6"/><circle cx="8" cy="-8" r="13" fill="#fffdf6"/></g>';
  }

  // ---------- 撈金魚裝飾 ----------
  function defs() {
    return '<defs>' +
      '<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#d8eef4"/></linearGradient>' +
      '<linearGradient id="grassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3df86"/><stop offset="1" stop-color="#9fd36b"/></linearGradient>' +
      '<linearGradient id="waterG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd3e6"/><stop offset="1" stop-color="#6fbdd6"/></linearGradient>' +
      '<radialGradient id="glowG"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>' +
      '</defs>';
  }

  // ---------- 路試主題裝飾 ----------
  function cone(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + sh(2, 1, 12, 4) +
      '<rect x="-11" y="-4" width="22" height="5" rx="2.5" fill="#f2c6a0"/><path d="M-7 -4 L-2.5 -30 Q0 -33 2.5 -30 L7 -4Z" fill="#f08a5d"/>' +
      '<path d="M-5.2 -14 L5.2 -14 L4.2 -20 L-4.2 -20Z" fill="#fffaf0"/></g>';
  }
  function roadSign(x, y, s, kind) {
    s = s || 1;
    let o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + sh(2, 1, 9, 3) + '<rect x="-2.5" y="-50" width="5" height="50" rx="2.5" fill="#7b7468"/>';
    if (kind === "slow") o += '<circle cx="0" cy="-60" r="15" fill="#fffaf0" stroke="#ee7f66" stroke-width="5"/><rect x="-7" y="-62" width="14" height="4" rx="2" fill="#6b5138"/>';
    else o += '<path d="M0 -76 L16 -58 L0 -40 L-16 -58Z" fill="#f8d878" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round"/><path d="M-5 -52 L0 -64 L5 -52" fill="none" stroke="#6b5138" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    return o + "</g>";
  }
  function gateDeco(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + sh(0, 1, 34, 5) +
      '<rect x="-30" y="-44" width="5" height="44" rx="2.5" fill="#f2a07a"/><rect x="25" y="-44" width="5" height="44" rx="2.5" fill="#f2a07a"/>' +
      '<path d="M-26 -44 L30 -44 L30 -30 L-26 -30Z" fill="#fff8ea"/><path d="M-26 -44 L-12 -44 L-20 -30 L-26 -30Z M2 -44 L16 -44 L8 -30 L2 -30Z" fill="#f2a07a"/></g>';
  }
  function potDeco(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + sh(1, 1, 12, 4) +
      '<path d="M-9 -5 Q-14 -17 -8 -25 L8 -25 Q14 -17 9 -5 Q0 0 -9 -5Z" fill="#d9825b"/><rect x="-8" y="-29" width="16" height="6" rx="3" fill="#e99a72"/><path d="M-7 -16 L7 -16" stroke="#fff3d6" stroke-width="2" stroke-linecap="round" opacity=".8"/></g>';
  }

  function townBG() {
    let o = '<rect width="' + W + '" height="' + H + '" fill="url(#grassG)"/>';
    // 草地色塊
    for (let y = 150, i = 0; y < H - 60; y += 150, i++) {
      const x1 = i % 2 ? 340 : 48, x2 = i % 2 ? 60 : 335, r1 = 46 + (i * 7) % 18, r2 = 40 + (i * 11) % 22;
      o += '<ellipse cx="' + x1 + '" cy="' + y + '" rx="' + r1 + '" ry="' + (r1 * 0.55) + '" fill="' + (i % 2 ? "#a9d97b" : "#b9e391") + '" opacity=".75"/>';
      o += '<ellipse cx="' + x2 + '" cy="' + (y + 78) + '" rx="' + r2 + '" ry="' + (r2 * 0.55) + '" fill="' + (i % 2 ? "#b9e391" : "#a9d97b") + '" opacity=".7"/>';
    }
    // 頂部遠景：天空與丘陵
    o += '<path d="M0 0 H390 V96 Q330 120 270 100 T140 104 T0 92Z" fill="url(#skyG)"/>';
    o += '<ellipse cx="70" cy="104" rx="80" ry="30" fill="#b5dfa0"/><ellipse cx="220" cy="112" rx="100" ry="34" fill="#a6d694"/><ellipse cx="350" cy="104" rx="70" ry="28" fill="#b5dfa0"/>';
    o += cloud(70, 40, 1) + cloud(320, 30, 0.8);
    return o;
  }
  function townDeco() {
    let o = "";
    // 頂部地標周圍
    o += house(196, 196, 1.05, "#e8826a") + tree(40, 232, 0.9, "apple") + tree(352, 232, 0.95, "orange");
    o += flowers(150, 242, 0.9) + flowers(236, 244, 0.9) + bush(70, 196, 0.8, true);
    // 終點前
    o += signalDeco(196, FORK[1] - 4, 0.95) + bench(40, FORK[1] - 6, 0.9) + tree(356, FORK[1] - 50, 0.85, "apple");
    const reds = ["#e8826a", "#d98a6a", "#e9a06a"];
    // 沿路每一關旁邊的裝飾（放在路的另一側，輪流換）
    for (let i = 0; i < N; i++) {
      const p = NODES[i], right = p[0] < 195, y = p[1];
      const sx = right ? 346 : 44, ix = right ? 292 : 98; // 外側／內側
      switch (i % 6) {
        case 0: o += tree(sx + (right ? 6 : -4), y + 10, 1.0, "apple") + flowers(right ? 238 : 108, y + 34, 0.85) + bush(right ? 372 : 22, y + 52, 0.8, true); break;
        case 1: o += house(right ? 338 : 52, y + 4, 0.85, reds[(i / 6 | 0) % 3]) + lamp(right ? 252 : 140, y - 28, 0.9); break;
        case 2: o += bench(right ? 332 : 58, y + 20, 0.9, !right) + tree(right ? 368 : 24, y - 22, 0.8, "orange") + mailbox(right ? 262 : 128, y + 36, 1); break;
        case 3: o += cone(right ? 318 : 70, y + 6, 1) + cone(right ? 344 : 44, y + 14, 1) + cone(right ? 330 : 58, y + 34, 0.95) + roadSign(right ? 366 : 26, y - 8, 0.95, "slow"); break;
        case 4: o += carDeco(right ? 330 : 62, y + 24, 0.95, ["#f4d27a", "#8fc4e8", "#f2a07a"][(i / 6 | 0) % 3], right ? -14 : 14) + fence(right ? 296 : 18, y + 58, 5, 0.9) + tree(right ? 370 : 20, y - 18, 0.75, "apple"); break;
        default: o += tree(sx, y + 6, 1.05, "orange") + gateDeco(right ? 286 : 104, y - 46, 0.62) + potDeco(right ? 330 : 60, y + 50, 1.1) + flowers(right ? 250 : 130, y + 20, 0.8); break;
      }
    }
    // 起點
    o += flowers(60, Y0 + 70, 1) + bush(330, Y0 + 80, 1, true) + tree(24, Y0 + 20, 0.8, "apple") + roadSign(318, Y0 + 56, 1, "warn");
    return o;
  }
  function townOnRoad() {
    let o = "";
    for (let i = 2; i < N - 1; i += 5) o += crosswalk(195, (NODES[i][1] + NODES[i + 1][1]) / 2, 0);
    return o;
  }

  function buildSVG() {
    let o = '<svg class="mapsvg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMin slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    o += defs();
    o += townBG();
    const rp = roadPath(), b1 = branch(LM.endless), b2 = branch(LM.daily);
    const all = [rp, b1, b2];
    function strokes(w, color, extra) { return all.map(function (d) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (extra || "") + "/>"; }).join(""); }
    o += '<g transform="translate(0 7)">' + strokes(66, "#b9a483", 'opacity=".45"') + "</g>";
    o += strokes(66, "#f6ead0") + strokes(52, "#dccdb6");
    o += strokes(3.5, "#fffaf0", 'stroke-dasharray="12 12" opacity=".95"');
    o += townDeco() + townOnRoad();
    // 起點小牌
    o += '<g transform="translate(195 ' + (Y0 + 106) + ')"><ellipse cx="2" cy="4" rx="44" ry="7" fill="#5a4636" opacity=".15"/><rect x="-42" y="-16" width="84" height="24" rx="12" fill="#fff6e4" stroke="#e3cda8" stroke-width="2"/><text x="0" y="1" font-size="13" font-weight="800" text-anchor="middle" fill="#8a6a4a">起　點</text></g>';
    o += "</svg>";
    return o;
  }

  window.LevelMap = { W: W, H: H, N: N, NODES: NODES, LM: LM, FORK: FORK, buildSVG: buildSVG };
})();
