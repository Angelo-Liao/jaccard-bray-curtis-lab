/* =========================================================
   生態群落分析公式互動指南：秋林溪畔像素畫布與互動核心
   ========================================================= */

/* ---------- 0A. Slim Hi-Bit Autumn Wilderness Pixel Canvas (Flowing Creek, No Dock/Boat) ---------- */
function setupPixelHero() {
  const canvas = document.getElementById('pixel-hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 320, H = 76;
  canvas.width = W;
  canvas.height = H;
  ctx.imageSmoothingEnabled = false;

  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const px = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const bg = document.createElement('canvas');
  bg.width = W;
  bg.height = H;
  const g = bg.getContext('2d');
  g.imageSmoothingEnabled = false;

  const bpx = (x, y, w, h, col) => {
    g.fillStyle = col;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  // 1. Dithered Dusk Sky
  const skyBands = [
    [0, 10, '#c79fa1'],
    [10, 9, '#dfa99b'],
    [19, 9, '#ecbe9e'],
    [28, 10, '#f4d8a6'],
    [38, 12, '#e9c7a8']
  ];
  skyBands.forEach(([y, h, c]) => bpx(0, y, W, h, c));

  // Soft pixel clouds
  const clouds = [
    [18, 7, 46, 4, '#f6dfc0'], [46, 11, 52, 3, '#f2cfa8'],
    [126, 11, 58, 4, '#f7e5c3'], [156, 15, 44, 3, '#ecc3a2'],
    [234, 6, 52, 4, '#e6b8a2'], [96, 20, 42, 3, '#f8e6c6']
  ];
  clouds.forEach(([x, y, w, h, c]) => {
    bpx(x, y, w, h, c);
    bpx(x + 6, y - 2, w - 14, 2, c);
  });

  // 2. Distant Lavender-Slate Mountain Peaks
  function drawMountain(peakX, peakY, baseL, baseR, mainCol, shadowCol, snowCol) {
    for (let y = peakY; y < 52; y++) {
      const t = (y - peakY) / (52 - peakY);
      const lx = peakX - t * (peakX - baseL);
      const rx = peakX + t * (baseR - peakX);
      const mid = peakX - t * 5;
      bpx(lx, y, mid - lx + 1, 1, snowCol && t < 0.4 ? snowCol : mainCol);
      bpx(mid, y, rx - mid + 1, 1, shadowCol);
    }
  }
  drawMountain(148, 14, 96, 202, '#9ca2b8', '#7d859d', '#d3d7e4');
  drawMountain(32, 3, -18, 108, '#8d94ad', '#626982', '#e4e7f0');
  drawMountain(296, 7, 240, 355, '#8b91a8', '#5e657d', '#dfe3ed');

  // 3. Background Conifer Ridge
  for (let x = 0; x < W; x += 4) {
    const h = 7 + Math.floor(rand() * 10);
    bpx(x, 47 - h, 4, h + 10, '#694328');
  }

  function drawPine(cx, topY, height, darkCol, lightCol) {
    for (let dy = 0; dy < height; dy++) {
      const t = dy / height;
      const tier = (dy % 4) === 0 ? 0.65 : 1;
      const halfW = Math.max(1, Math.floor((1 + t * (height * 0.36)) * tier));
      bpx(cx - halfW, topY + dy, halfW * 2 + 1, 1, darkCol);
      if (dy % 2 === 0 && halfW > 2) {
        bpx(cx - halfW + 1, topY + dy, Math.max(1, halfW - 1), 1, lightCol);
      }
    }
    bpx(cx - 1, topY + height, 3, 5, '#2d2018');
  }

  function drawFoliage(cx, cy, rx, ry, palette) {
    for (let y = -ry; y <= ry; y++) {
      for (let x = -rx; x <= rx; x += 2) {
        const d = (x * x) / (rx * rx) + (y * y) / (ry * ry);
        if (d <= 0.88 + rand() * 0.25) {
          let idx = 1;
          if (y < -ry * 0.25 && x < rx * 0.3) idx = 0;
          else if (y > ry * 0.25 || x > rx * 0.35) idx = 2;
          if (rand() < 0.22) idx = Math.floor(rand() * palette.length);
          bpx(cx + x, cy + y, 2, 2, palette[idx]);
        }
      }
    }
  }

  // 4. Layered Autumn Canopy
  const palRed = ['#e86a24', '#c93818', '#8c1e16'];
  const palGold = ['#f8c64b', '#eb9628', '#c45c1b'];
  const palOrange = ['#f28729', '#d9481e', '#992618'];

  drawFoliage(22, 48, 26, 15, palRed);
  drawFoliage(56, 47, 24, 14, palOrange);
  drawFoliage(98, 44, 26, 16, palRed);
  drawFoliage(132, 48, 22, 13, palOrange);
  drawFoliage(162, 44, 20, 15, palGold);
  drawFoliage(228, 40, 26, 16, palGold);
  drawFoliage(268, 38, 28, 16, palOrange);
  drawFoliage(304, 38, 26, 18, palRed);

  drawPine(74, 14, 38, '#4a341c', '#735327');
  drawPine(188, 10, 44, '#3d2a18', '#634522');
  drawPine(208, 18, 34, '#4c351d', '#735328');
  drawPine(248, 6, 30, '#46321b', '#694b24');

  drawFoliage(226, 46, 18, 13, palGold);
  drawFoliage(288, 44, 24, 14, palOrange);

  // 5. Weathered Timber Cabin Nestled in Right Woods
  bpx(228, 42, 54, 17, '#3b2f2c');
  for (let y = 43; y < 58; y += 3) {
    bpx(228, y, 54, 1, '#261d1b');
    bpx(230, y + 1, 50, 1, '#52423d');
  }
  bpx(234, 47, 10, 11, '#221918');
  bpx(236, 49, 6, 9, '#5e4c3b');
  bpx(266, 47, 9, 7, '#1b1414');
  bpx(268, 49, 5, 3, '#f2a83b');

  for (let i = 0; i < 11; i++) {
    bpx(222 + i, 42 - i, 64 - i * 1.4, 2, i % 3 === 0 ? '#5c667d' : '#444c61');
  }
  bpx(260, 28, 6, 7, '#5e585a');
  bpx(232, 39, 12, 2, '#7b873c');
  bpx(248, 36, 9, 2, '#8b9944');
  bpx(252, 38, 5, 2, '#e86a24');

  // 6. Mossy Autumn Forest Bank & Small Flowing Creek (No dock, no boat)
  bpx(0, 56, W, 20, '#362c2b');
  for (let x = 0; x < W; x += 6) {
    const rh = 2 + Math.floor(rand() * 4);
    bpx(x, 60 - rh, 7, rh + 3, rand() > 0.5 ? '#544e57' : '#433c44');
    bpx(x + 1, 60 - rh, 4, 2, rand() > 0.45 ? '#6d7840' : '#736c78');
  }
  drawFoliage(34, 57, 20, 6, palRed);
  drawFoliage(126, 58, 22, 5, palOrange);
  drawFoliage(302, 57, 22, 8, palRed);

  // Small winding creek channel (y: 62..71) + mossy foreground bank
  for (let x = 0; x < W; x++) {
    const bend = Math.round(Math.sin(x * 0.03) * 1.5);
    const cy = 63 + bend;
    bpx(x, cy, 1, 7, '#3d4c63');
    bpx(x, cy + 1, 1, 5, '#4f6582');
    bpx(x, cy + 2, 1, 2, '#7089a6');
    bpx(x, cy + 7, 1, H - (cy + 7), '#2a2224');
    if (x % 7 === 0) bpx(x, cy + 7, 5, 2, '#5a6636');
    if (x % 13 === 0) bpx(x, cy + 8, 4, 2, '#c9431f');
  }
  [24, 62, 108, 154, 198, 246, 288].forEach(sx => {
    const bend = Math.round(Math.sin(sx * 0.03) * 1.5);
    bpx(sx, 62 + bend, 5, 2, '#756f7a');
    bpx(sx + 1, 62 + bend, 3, 1, '#9a94a1');
  });

  const leaves = Array.from({ length: 12 }, (_, i) => ({
    x: (i * 27) % W,
    y: 12 + (i * 9) % 48,
    speedX: 0.14 + (i % 3) * 0.05,
    speedY: 0.06 + (i % 2) * 0.04,
    col: i % 3 === 0 ? '#f8c64b' : i % 3 === 1 ? '#e86a24' : '#d9431f'
  }));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;

  function renderHero() {
    ctx.drawImage(bg, 0, 0);

    // Flowing creek water glints moving steadily left-to-right
    for (let i = 0; i < 28; i++) {
      const rx = ((i * 19 + Math.floor(frame * 0.45)) % W + W) % W;
      const bend = Math.round(Math.sin(rx * 0.03) * 1.5);
      const ry = 64 + bend + (i % 4);
      const rw = 4 + (i % 3) * 3;
      const col = i % 3 === 0 ? '#e8d2be' : i % 3 === 1 ? '#9cb6d4' : '#d98a6c';
      px(rx, ry, rw, 1, col);
    }

    // Drifting autumn pixel leaves
    leaves.forEach(lf => {
      px(lf.x, lf.y, 2, 1, lf.col);
      if (!reducedMotion) {
        lf.x += lf.speedX;
        lf.y += lf.speedY + Math.sin(frame * 0.04 + lf.x * 0.05) * 0.04;
        if (lf.x > W) lf.x = -2;
        if (lf.y > 66) {
          lf.y = 8 + (frame % 22);
          lf.x = (lf.x + 64) % W;
        }
      }
    });

    if (!reducedMotion) {
      frame++;
      requestAnimationFrame(renderHero);
    }
  }

  renderHero();
}

/* ---------- 0B. Reading Progress & Scrollspy ---------- */
function setupNavigation() {
  const bar = document.getElementById('progress-bar');
  const navLinks = Array.from(document.querySelectorAll('nav.nav-links a'));
  const sections = navLinks
    .map(a => document.getElementById(a.dataset.section))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = pct + '%';

    let current = sections[0]?.id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 130) current = sec.id;
    }
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.section === current));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- 1. Jaccard Interactive Venn ---------- */
function setJaccard(a, b, c) {
  document.getElementById('sl-a').value = a;
  document.getElementById('sl-b').value = b;
  document.getElementById('sl-c').value = c;
  updateJaccard();
}

function updateJaccard() {
  const a = +document.getElementById('sl-a').value;
  const b = +document.getElementById('sl-b').value;
  const c = +document.getElementById('sl-c').value;
  document.getElementById('val-a').textContent = a;
  document.getElementById('val-b').textContent = b;
  document.getElementById('val-c').textContent = c;

  const u = a + b + c;
  const j = u > 0 ? a / u : NaN;
  const dj = u > 0 ? (b + c) / u : NaN;

  document.getElementById('out-u').textContent = u;
  document.getElementById('out-j').textContent = isNaN(j) ? 'NA' : j.toFixed(3);
  document.getElementById('out-dj').textContent = isNaN(dj) ? 'NA' : dj.toFixed(3);

  document.getElementById('venn-a-txt').textContent = `a = ${a}`;
  document.getElementById('venn-b-txt').textContent = `b = ${b}`;
  document.getElementById('venn-c-txt').textContent = `c = ${c}`;

  const shift = isNaN(j) ? 55 : 74 - j * 54;
  document.getElementById('venn-expert').setAttribute('cx', (210 - shift).toFixed(1));
  document.getElementById('venn-inat').setAttribute('cx', (210 + shift).toFixed(1));

  const calcBox = document.getElementById('jaccard-calc');
  if (u === 0) {
    calcBox.textContent = 'U = 0，兩來源皆無物種記錄，J 與 D_J 為 NA';
  } else {
    calcBox.innerHTML =
      `J   = ${a} / (${a} + ${b} + ${c}) = ${a} / ${u} = <strong>${j.toFixed(3)}</strong><br>` +
      `D_J = (${b} + ${c}) / ${u} = ${b + c} / ${u} = <strong>${dj.toFixed(3)}</strong>`;
  }
}

/* ---------- 2. Beta Partitioning Matrix (Baselga 2012) ---------- */
const N_SP = 10;
let betaExpert = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0];
let betaInat   = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1];

function setBetaPreset(type) {
  if (type === 'nested') {
    betaExpert = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0];
    betaInat   = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
  } else if (type === 'turnover') {
    betaExpert = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
    betaInat   = [1, 1, 0, 0, 0, 1, 1, 1, 0, 0];
  } else if (type === 'mixed') {
    betaExpert = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0];
    betaInat   = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1];
  } else if (type === 'disjoint') {
    betaExpert = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0];
    betaInat   = [0, 0, 0, 0, 0, 0, 1, 1, 0, 0];
  }
  renderBetaMatrix();
}

function toggleSp(who, idx) {
  if (who === 'expert') betaExpert[idx] = betaExpert[idx] ? 0 : 1;
  else betaInat[idx] = betaInat[idx] ? 0 : 1;
  renderBetaMatrix();
}

function drawBaselgaSchematic(a, b, c) {
  const svg = document.getElementById('baselga-svg');
  const u = a + b + c;
  if (u === 0) {
    svg.innerHTML = `<text x="210" y="60" text-anchor="middle" font-size="12" fill="#6c5b5c">點選上方物種方塊以顯示 Baselga (2012) 拆解示意圖</text>`;
    return;
  }

  const m = Math.min(b, c);
  const diff = Math.abs(b - c);
  const padL = 16, padR = 16;
  const totalW = 420 - padL - padR;
  const unitW = totalW / u;

  const wMin = m * unitW;
  const wA = a * unitW;
  const wDiff = diff * unitW;
  const x0 = padL;
  const xA = x0 + wMin;
  const xMin2 = xA + wA;
  const xDiff = xMin2 + wMin;
  const boxW = wMin * 2 + wA;

  const excessColor = b > c ? '#3d5a80' : '#4a7846';
  const excessLabel = b > c ? `多出 ${diff} (專家)` : `多出 ${diff} (iNat)`;

  let html = `
    <text x="${padL}" y="15" font-size="10.5" font-weight="800" fill="#221a1c">Baselga (2012) 分母圖解：總聯集 U = ${u}，等豐富度可替換上限 = a + 2min(b,c) = ${a + 2 * m}</text>
  `;

  if (m > 0) {
    html += `<rect x="${x0}" y="30" width="${wMin - 1}" height="28" fill="#3d5a80" stroke="#221a1c" stroke-width="1.5"/>`;
    if (wMin >= 26) html += `<text x="${x0 + wMin / 2}" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${m}</text>`;
  }
  if (a > 0) {
    html += `<rect x="${xA}" y="30" width="${wA - 1}" height="28" fill="#636b82" stroke="#221a1c" stroke-width="1.5"/>`;
    if (wA >= 26) html += `<text x="${xA + wA / 2}" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">a=${a}</text>`;
  }
  if (m > 0) {
    html += `<rect x="${xMin2}" y="30" width="${wMin - 1}" height="28" fill="#4a7846" stroke="#221a1c" stroke-width="1.5"/>`;
    if (wMin >= 26) html += `<text x="${xMin2 + wMin / 2}" y="48" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">${m}</text>`;
  }
  if (diff > 0) {
    html += `<rect x="${xDiff}" y="30" width="${wDiff}" height="28" fill="${excessColor}" fill-opacity="0.25" stroke="${excessColor}" stroke-dasharray="4,2" stroke-width="1.5"/>`;
    if (wDiff >= 48) html += `<text x="${xDiff + wDiff / 2}" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="${excessColor}">${excessLabel}</text>`;
  }

  if (boxW > 2) {
    html += `
      <rect x="${x0 - 2}" y="25" width="${boxW + 3}" height="38" fill="none" stroke="#d9431f" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="${Math.max(105, Math.min(315, x0 + boxW / 2))}" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d9431f">↑ 虛線框：替換分母 a + 2min(b,c) = ${a + 2 * m}</text>
    `;
  }
  if (diff > 0) {
    html += `<text x="210" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#b86b14">框外為豐富度差 |b−c| = ${diff}（巢狀來源）</text>`;
  } else {
    html += `<text x="210" y="99" text-anchor="middle" font-size="10" fill="#6c5b5c">兩地豐富度相同（b = c），框外無多餘物種，巢狀成分 = 0</text>`;
  }

  svg.innerHTML = html;
}

function renderBetaMatrix() {
  const rowE = document.getElementById('row-expert');
  const rowI = document.getElementById('row-inat');
  rowE.innerHTML = '';
  rowI.innerHTML = '';

  let a = 0, b = 0, c = 0;
  for (let i = 0; i < N_SP; i++) {
    const e = betaExpert[i], n = betaInat[i];
    if (e && n) a++;
    else if (e && !n) b++;
    else if (!e && n) c++;

    const cellE = document.createElement('button');
    cellE.type = 'button';
    cellE.className = 'sp-cell ' + (e ? (n ? 'on-shared' : 'on-expert') : '');
    cellE.textContent = i + 1;
    cellE.setAttribute('aria-label', `專家物種 ${i + 1}`);
    cellE.onclick = () => toggleSp('expert', i);
    rowE.appendChild(cellE);

    const cellI = document.createElement('button');
    cellI.type = 'button';
    cellI.className = 'sp-cell ' + (n ? (e ? 'on-shared' : 'on-inat') : '');
    cellI.textContent = i + 1;
    cellI.setAttribute('aria-label', `iNat 物種 ${i + 1}`);
    cellI.onclick = () => toggleSp('inat', i);
    rowI.appendChild(cellI);
  }

  drawBaselgaSchematic(a, b, c);

  const u = a + b + c;
  const m = Math.min(b, c);
  const bjac = u > 0 ? (b + c) / u : NaN;
  const denomJtu = a + 2 * m;
  const bjtu = denomJtu > 0 ? (2 * m) / denomJtu : 0;
  const bjne = u > 0 ? Math.max(0, bjac - bjtu) : NaN;
  const sim = u > 0 ? 1 - bjac : NaN;
  const tfrac = (!isNaN(bjac) && bjac > 0) ? (bjtu / bjac) : NaN;

  document.getElementById('beta-abc-summary').textContent = `a=${a}, b=${b}, c=${c}`;
  document.getElementById('out-bjac').textContent = isNaN(bjac) ? 'NA' : bjac.toFixed(3);
  document.getElementById('out-bjtu').textContent = isNaN(bjac) ? 'NA' : bjtu.toFixed(3);
  document.getElementById('out-bjne').textContent = isNaN(bjne) ? 'NA' : bjne.toFixed(3);
  document.getElementById('out-tfrac').textContent = isNaN(tfrac) ? 'NA' : (tfrac * 100).toFixed(1) + '%';

  const wJtu = isNaN(bjac) ? 0 : bjtu * 100;
  const wJne = isNaN(bjne) ? 0 : bjne * 100;
  const wSim = isNaN(sim) ? 0 : sim * 100;
  const elJtu = document.getElementById('bar-jtu');
  const elJne = document.getElementById('bar-jne');
  const elSim = document.getElementById('bar-sim');
  elJtu.style.width = wJtu + '%';
  elJne.style.width = wJne + '%';
  elSim.style.width = wSim + '%';
  elJtu.textContent = wJtu >= 13 ? `替換 ${bjtu.toFixed(2)}` : '';
  elJne.textContent = wJne >= 13 ? `巢狀 ${bjne.toFixed(2)}` : '';
  elSim.textContent = wSim >= 13 ? `相似 ${sim.toFixed(2)}` : '';

  const calcBox = document.getElementById('beta-calc');
  if (u === 0) {
    calcBox.textContent = '請至少點選一個物種。';
  } else {
    calcBox.innerHTML =
      `β_jtu = 2×min(${b},${c}) / (${a} + 2×${m}) = ${2 * m} / ${denomJtu} = <strong>${bjtu.toFixed(3)}</strong><br>` +
      `β_jne = β_jac − β_jtu = ${bjac.toFixed(3)} − ${bjtu.toFixed(3)} = <strong>${bjne.toFixed(3)}</strong>`;
  }

  const interp = document.getElementById('beta-interpret');
  if (u === 0) {
    interp.innerHTML = '請至少點選一個物種。';
  } else if (bjac === 0) {
    interp.innerHTML = '<strong>完全一致</strong>：兩份物種清單沒有任何差異（β<sub>jac</sub> = 0）。';
  } else if (bjtu === 0 && bjne > 0) {
    interp.innerHTML = '<strong>純巢狀結構</strong>：物種較少的一方完全是較多一方的子集，沒有任何物種替換，反映採樣完整度的落差。';
  } else if (bjne < 1e-9 && bjtu > 0) {
    if (a === 0 && b !== c) {
      interp.innerHTML = '<strong>完全替換（無共有物種）</strong>：雖然兩地豐富度不同，但因 <i>a</i> = 0 不存在子集關係，巢狀成分 β<sub>jne</sub> = 0，差異 100% 歸因於替換。';
    } else {
      interp.innerHTML = '<strong>純物種替換</strong>：兩邊豐富度相同，差異完全來自各自記錄到不同的物種（高互補性）。';
    }
  } else if (tfrac > 0.6) {
    interp.innerHTML = `<strong>以物種替換為主（替換佔 ${(tfrac * 100).toFixed(0)}%）</strong>：除了豐富度落差外，兩來源各自記錄到許多不同植物。`;
  } else {
    interp.innerHTML = `<strong>以巢狀結構為主（巢狀佔 ${((1 - tfrac) * 100).toFixed(0)}%）</strong>：差異主要來自豐富度不對等，少部分來自物種替換。`;
  }
}

/* ---------- 3 & 4. Bray-Curtis + Spearman ---------- */
let speciesData = [
  { name: '相思樹', expert: 50, inat: 12 },
  { name: '芒草', expert: 30, inat: 8 },
  { name: '腎蕨', expert: 15, inat: 6 },
  { name: '姑婆芋', expert: 10, inat: 20 },
  { name: '大花咸豐草', expert: 5, inat: 54 }
];

function setAbundancePreset(type) {
  if (type === 'similar') {
    speciesData = [
      { name: '相思樹', expert: 50, inat: 48 },
      { name: '芒草', expert: 30, inat: 28 },
      { name: '腎蕨', expert: 15, inat: 14 },
      { name: '姑婆芋', expert: 10, inat: 11 },
      { name: '大花咸豐草', expert: 5, inat: 4 }
    ];
  } else if (type === 'bias') {
    speciesData = [
      { name: '相思樹', expert: 55, inat: 8 },
      { name: '芒草', expert: 30, inat: 6 },
      { name: '腎蕨', expert: 15, inat: 10 },
      { name: '姑婆芋', expert: 10, inat: 22 },
      { name: '大花咸豐草', expert: 5, inat: 54 }
    ];
  } else if (type === 'unique') {
    speciesData = [
      { name: '相思樹', expert: 45, inat: 15 },
      { name: '芒草', expert: 30, inat: 0 },
      { name: '腎蕨', expert: 20, inat: 10 },
      { name: '姑婆芋', expert: 0, inat: 25 },
      { name: '大花咸豐草', expert: 5, inat: 50 }
    ];
  }
  renderAbundanceTable();
  updateBCAndSpearman();
}

function renderAbundanceTable() {
  const tbody = document.getElementById('abundance-tbody');
  tbody.innerHTML = '';
  speciesData.forEach((sp, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${sp.name}</strong></td>
      <td>
        <div class="input-combo">
          <input type="range" min="0" max="100" value="${Math.min(100, sp.expert)}" data-idx="${i}" data-field="expert" class="ab-range" />
          <input class="num-input ab-num" type="number" min="0" max="999" value="${sp.expert}" data-idx="${i}" data-field="expert" />
        </div>
      </td>
      <td>
        <div class="input-combo">
          <input type="range" min="0" max="100" value="${Math.min(100, sp.inat)}" data-idx="${i}" data-field="inat" class="ab-range" />
          <input class="num-input ab-num" type="number" min="0" max="999" value="${sp.inat}" data-idx="${i}" data-field="inat" />
        </div>
      </td>
      <td class="mono" id="ov-${i}">0.0%</td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll('.ab-range, .ab-num').forEach(inp => {
    inp.addEventListener('input', e => {
      const idx = +e.target.dataset.idx;
      const field = e.target.dataset.field;
      const val = Math.max(0, Number(e.target.value) || 0);
      speciesData[idx][field] = val;
      const cell = e.target.closest('td');
      const rangeEl = cell.querySelector('.ab-range');
      const numEl = cell.querySelector('.ab-num');
      if (e.target.classList.contains('ab-range')) numEl.value = val;
      else rangeEl.value = Math.min(100, val);
      updateBCAndSpearman();
    });
  });
}

function averageRanks(arr) {
  const indexed = arr.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v);
  const ranks = new Array(arr.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i;
    while (j + 1 < indexed.length && indexed[j + 1].v === indexed[i].v) j++;
    const avgRank = (i + j) / 2 + 1;
    for (let k = i; k <= j; k++) ranks[indexed[k].i] = avgRank;
    i = j + 1;
  }
  return ranks;
}

function pearson(x, y) {
  const n = x.length;
  if (n < 2) return NaN;
  const mx = x.reduce((s, v) => s + v, 0) / n;
  const my = y.reduce((s, v) => s + v, 0) / n;
  let num = 0, dx2 = 0, dy2 = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i] - mx, dy = y[i] - my;
    num += dx * dy;
    dx2 += dx * dx;
    dy2 += dy * dy;
  }
  return (dx2 === 0 || dy2 === 0) ? NaN : num / Math.sqrt(dx2 * dy2);
}

function spearman(x, y) {
  return x.length < 2 ? NaN : pearson(averageRanks(x), averageRanks(y));
}

function updateBCAndSpearman() {
  const sumE = speciesData.reduce((s, d) => s + d.expert, 0);
  const sumI = speciesData.reduce((s, d) => s + d.inat, 0);
  const Rc = speciesData.map(d => sumE > 0 ? d.expert / sumE : 0);
  const Pi = speciesData.map(d => sumI > 0 ? d.inat / sumI : 0);

  let a = 0, b = 0, c = 0;
  speciesData.forEach(d => {
    if (d.expert > 0 && d.inat > 0) a++;
    else if (d.expert > 0 && d.inat === 0) b++;
    else if (d.expert === 0 && d.inat > 0) c++;
  });
  const jVal = (a + b + c) > 0 ? a / (a + b + c) : NaN;
  document.getElementById('out-bc-j').textContent = isNaN(jVal) ? 'NA' : jVal.toFixed(3);

  let bcs = NaN, bcd = NaN;
  const minParts = [];
  if (sumE > 0 && sumI > 0) {
    let diffSum = 0, minSum = 0;
    for (let i = 0; i < speciesData.length; i++) {
      diffSum += Math.abs(Pi[i] - Rc[i]);
      const ov = Math.min(Pi[i], Rc[i]);
      minSum += ov;
      minParts.push(ov.toFixed(2));
      const cell = document.getElementById(`ov-${i}`);
      if (cell) cell.textContent = (ov * 100).toFixed(1) + '%';
    }
    bcd = diffSum / 2;
    bcs = minSum;
  } else {
    speciesData.forEach((_, i) => {
      const cell = document.getElementById(`ov-${i}`);
      if (cell) cell.textContent = 'NA';
    });
  }

  document.getElementById('out-bcs').textContent = isNaN(bcs) ? 'NA' : bcs.toFixed(3);
  document.getElementById('out-bcd').textContent = isNaN(bcd) ? 'NA' : bcd.toFixed(3);

  const bcCalc = document.getElementById('bc-calc');
  if (isNaN(bcs)) {
    bcCalc.textContent = '任一來源總和為 0，無法標準化計算 Bray-Curtis。';
  } else {
    bcCalc.innerHTML =
      `BC_s = Σ min(P_i, R_c) = ${minParts.join(' + ')} = <strong>${bcs.toFixed(3)}</strong><br>` +
      `BC_d = 1 − BC_s = <strong>${bcd.toFixed(3)}</strong>`;
  }

  drawBCChart(Rc, Pi);

  const commonIdx = [], unionIdx = [];
  speciesData.forEach((d, i) => {
    if (d.expert > 0 || d.inat > 0) unionIdx.push(i);
    if (d.expert > 0 && d.inat > 0) commonIdx.push(i);
  });

  const rhoCommon = (sumE > 0 && sumI > 0)
    ? spearman(commonIdx.map(i => Pi[i]), commonIdx.map(i => Rc[i]))
    : NaN;
  const rhoUnion = (sumE > 0 && sumI > 0)
    ? spearman(unionIdx.map(i => Pi[i]), unionIdx.map(i => Rc[i]))
    : NaN;

  document.getElementById('out-rho-common').textContent = isNaN(rhoCommon) ? 'NA' : rhoCommon.toFixed(3);
  document.getElementById('out-rho-union').textContent = isNaN(rhoUnion) ? 'NA' : rhoUnion.toFixed(3);

  drawSpearmanSlope(Rc, Pi);

  const spInterp = document.getElementById('spearman-interpret');
  if (isNaN(rhoUnion) && isNaN(rhoCommon)) {
    spInterp.textContent = '目前資料不足或為常數，無法計算 Spearman 等級相關。';
  } else if (!isNaN(rhoCommon) && !isNaN(rhoUnion) && (rhoCommon - rhoUnion > 0.35)) {
    spInterp.innerHTML = `<strong>注意落差</strong>：只看共有物種時排序高度一致（ρ<sub>common</sub> = ${rhoCommon.toFixed(2)}），納入獨有物種補 0 後相關性明顯下降（ρ<sub>union</sub> = ${rhoUnion.toFixed(2)}），這正是單方補 0 墊底的效應。`;
  } else if (!isNaN(rhoUnion) && rhoUnion < 0) {
    spInterp.innerHTML = `<strong>負相關（ρ<sub>union</sub> = ${rhoUnion.toFixed(2)}）</strong>：專家認為越優勢的物種，在 iNat 上反而排名越後面（例如民眾偏好拍顯眼野花、忽略常見喬木或禾草）。`;
  } else if (!isNaN(rhoUnion) && rhoUnion >= 0.7) {
    spInterp.innerHTML = `<strong>高度正相關（ρ<sub>union</sub> = ${rhoUnion.toFixed(2)}）</strong>：兩來源對物種常見程度的排名順序相當一致。`;
  } else {
    spInterp.innerHTML = '<strong>中度或弱相關</strong>：兩來源在部分物種上的常見排名出現交叉，可從上方連線看出名次落差最大的物種。';
  }
}

function drawBCChart(Rc, Pi) {
  const svg = document.getElementById('bc-svg');
  const W = 420, H = 185, maxVal = Math.max(0.5, ...Rc, ...Pi);
  const padL = 18, padR = 12, padT = 22, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const groupW = plotW / speciesData.length;

  let html = `
    <text x="${padL}" y="14" font-size="11" font-weight="800" fill="#3d5a80">■ 專家比例 R_c</text>
    <text x="${padL + 100}" y="14" font-size="11" font-weight="800" fill="#4a7846">■ iNat 比例 P_i</text>
    <text x="${padL + 205}" y="14" font-size="11" font-weight="800" fill="#d9431f">▨ 重疊 min(P_i, R_c)</text>
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#221a1c" stroke-width="2"/>
  `;

  speciesData.forEach((sp, i) => {
    const cx = padL + i * groupW + groupW / 2, bw = 20;
    const hE = (Rc[i] / maxVal) * plotH;
    const hI = (Pi[i] / maxVal) * plotH;
    const hOv = (Math.min(Rc[i], Pi[i]) / maxVal) * plotH;
    html += `
      <rect x="${cx - bw - 2}" y="${padT + plotH - hE}" width="${bw}" height="${hE}" fill="#3d5a80" stroke="#221a1c" stroke-width="1.5"/>
      <rect x="${cx + 2}" y="${padT + plotH - hI}" width="${bw}" height="${hI}" fill="#4a7846" stroke="#221a1c" stroke-width="1.5"/>
      <rect x="${cx - bw - 2}" y="${padT + plotH - hOv}" width="${bw * 2 + 4}" height="${hOv}" fill="#e89f2c" fill-opacity="0.34" stroke="#d9431f" stroke-dasharray="4,2" stroke-width="1.5"/>
      <text x="${cx}" y="${padT + plotH + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#221a1c">${sp.name}</text>
      <text x="${cx}" y="${padT + plotH + 28}" text-anchor="middle" font-size="9.5" fill="#6c5b5c">${(Rc[i] * 100).toFixed(0)}% vs ${(Pi[i] * 100).toFixed(0)}%</text>
    `;
  });
  svg.innerHTML = html;
}

function drawSpearmanSlope(Rc, Pi) {
  const svg = document.getElementById('spearman-svg');
  const n = speciesData.length;
  const rE = averageRanks(Rc.map(v => -v));
  const rI = averageRanks(Pi.map(v => -v));
  const leftX = 118, rightX = 302, topY = 38, botY = 195;
  const yForRank = r => topY + ((r - 1) / Math.max(1, n - 1)) * (botY - topY);

  let html = `
    <text x="${leftX}" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#3d5a80">專家名次（第 1 名 = 最高）</text>
    <text x="${rightX}" y="18" text-anchor="middle" font-size="12" font-weight="800" fill="#4a7846">iNat 名次（第 1 名 = 最高）</text>
    <line x1="${leftX}" y1="${topY - 6}" x2="${leftX}" y2="${botY + 6}" stroke="#221a1c" stroke-width="2"/>
    <line x1="${rightX}" y1="${topY - 6}" x2="${rightX}" y2="${botY + 6}" stroke="#221a1c" stroke-width="2"/>
  `;

  const colors = ['#d9431f', '#3d5a80', '#4a7846', '#942319', '#c97a08'];
  speciesData.forEach((sp, i) => {
    const y1 = yForRank(rE[i]), y2 = yForRank(rI[i]);
    const isZero = sp.expert === 0 || sp.inat === 0;
    const col = colors[i % colors.length];
    html += `
      <line x1="${leftX}" y1="${y1}" x2="${rightX}" y2="${y2}" stroke="${col}" stroke-width="${isZero ? 2 : 2.8}" stroke-dasharray="${isZero ? '5,4' : 'none'}"/>
      <rect x="${leftX - 4}" y="${y1 - 4}" width="8" height="8" fill="${col}" stroke="#221a1c" stroke-width="1.5"/>
      <rect x="${rightX - 4}" y="${y2 - 4}" width="8" height="8" fill="${col}" stroke="#221a1c" stroke-width="1.5"/>
      <text x="${leftX - 11}" y="${y1 + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#221a1c">${sp.name} (#${rE[i]})</text>
      <text x="${rightX + 11}" y="${y2 + 4}" text-anchor="start" font-size="11" font-weight="700" fill="#221a1c">#${rI[i]} ${sp.name}</text>
    `;
  });
  svg.innerHTML = html;
}

/* ---------- 5. Decision Helper & References ---------- */
const DECISION_ANSWERS = {
  q1: '看 <strong>Jaccard 相似度 (<i>J</i>)</strong>：只看物種有無，直接告訴你共有物種佔所有物種聯集的比例，排除雙零。',
  q2: '看 <strong>Baselga Beta 拆解（β<sub>jtu</sub> 與 β<sub>jne</sub>）</strong>：若 β<sub>jne</sub> 佔大宗，表示一方只是另一方的子集（採樣不完整）；若 β<sub>jtu</sub> 佔大宗，表示兩者各自記錄到不同植物（具互補性）。',
  q3: '看 <strong>Bray-Curtis（<i>BC<sub>s</sub></i>, <i>BC<sub>d</sub></i>）</strong>：先將筆數與覆蓋度各自標準化為相對比例，衡量優勢物種組成結構的重疊面積。',
  q4: '看 <strong>Spearman 等級相關（ρ<sub>common</sub> 與 ρ<sub>union</sub>）</strong>：先轉名次再套 Pearson 相關公式，檢驗常見程度的排序是否一致；同時對照共有物種與聯集補 0，可避免被大量獨有物種誤導。'
};

function setupDecisionHelper() {
  const btns = document.querySelectorAll('#decision-btns .btn');
  const out = document.getElementById('decision-result');
  const show = key => {
    btns.forEach(b => b.classList.toggle('active', b.dataset.q === key));
    out.innerHTML = DECISION_ANSWERS[key];
  };
  btns.forEach(b => b.addEventListener('click', () => show(b.dataset.q)));
  show('q1');
}

function setupReferenceFilters() {
  const btns = document.querySelectorAll('#ref-filters .btn');
  const items = document.querySelectorAll('#ref-list .paper-item');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach(b => b.classList.toggle('active', b === btn));
      items.forEach(item => {
        item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
      });
    });
  });

  document.querySelectorAll('.copy-cite-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const citeEl = btn.closest('.cite-row').querySelector('.cite');
      const text = citeEl.innerText.trim().replace(/\s+/g, ' ');
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = '已複製';
        setTimeout(() => (btn.textContent = '複製引用'), 1500);
      });
    });
  });
}

/* ---------- Init All ---------- */
window.addEventListener('DOMContentLoaded', () => {
  setupPixelHero();
  setupNavigation();
  setupDecisionHelper();
  setupReferenceFilters();

  ['sl-a', 'sl-b', 'sl-c'].forEach(id =>
    document.getElementById(id).addEventListener('input', updateJaccard)
  );
  document.querySelectorAll('[data-jaccard]').forEach(btn => {
    btn.addEventListener('click', () => {
      const [a, b, c] = btn.dataset.jaccard.split(',').map(Number);
      setJaccard(a, b, c);
    });
  });

  document.querySelectorAll('[data-beta]').forEach(btn => {
    btn.addEventListener('click', () => setBetaPreset(btn.dataset.beta));
  });

  document.querySelectorAll('[data-abundance]').forEach(btn => {
    btn.addEventListener('click', () => setAbundancePreset(btn.dataset.abundance));
  });

  const copyBtn = document.getElementById('copy-r-btn');
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('r-code-block').innerText).then(() => {
      copyBtn.textContent = '已複製';
      setTimeout(() => (copyBtn.textContent = '複製 R 程式碼'), 1600);
    });
  });

  updateJaccard();
  renderBetaMatrix();
  renderAbundanceTable();
  updateBCAndSpearman();
});
