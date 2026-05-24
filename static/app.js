/* ═══════════════════════════════════════════════════════════
   BRAND DATABASE  [size, chest_min, chest_max, waist_min, waist_max] cm
═══════════════════════════════════════════════════════════ */
const BRAND_DB = {
  nike:           { label:"Nike",          url:"https://www.nike.com/size-fit/mens-tops-shirts",
    chart:{ male:[["XS",81,86,71,76],["S",86,91,76,81],["M",91,97,81,86],["L",97,104,86,94],["XL",104,112,94,101],["2XL",112,119,101,109],["3XL",119,127,109,116]],
            female:[["XS",79,84,61,66],["S",84,89,66,71],["M",89,94,71,76],["L",94,102,76,84],["XL",102,109,84,91],["2XL",109,117,91,99]] }},
  adidas:         { label:"Adidas",        url:"https://www.adidas.com/us/help/size_charts",
    chart:{ male:[["XS",81,86,71,76],["S",86,91,76,81],["M",91,96,81,86],["L",96,101,86,91],["XL",101,106,91,97],["2XL",106,111,97,102],["3XL",111,119,102,109]],
            female:[["XS",76,82,58,63],["S",82,88,63,69],["M",88,94,69,75],["L",94,100,75,81],["XL",100,106,81,87],["2XL",106,113,87,94]] }},
  "adidas-f1":    { label:"Adidas F1 2026",url:"https://shop-int.mercedesamgf1.com/pages/size-guide",
    // Adidas makes gear for: Mercedes, Audi/Sauber, Alpine F1 teams.
    // "Teamgeist" = Adidas premium team-jersey product line (key identifier).
    aliases:[
      // ── Adidas product-line keywords ──
      "teamgeist","adidas teamgeist","adidas f1",
      // ── Mercedes AMG Petronas ──
      "mercedes amg petronas","mercedes amg","amg petronas",
      "petronas formula 1","formula 1 team","f1 team driver","formula one team",
      "mercedes f1","mercedes-amg f1","mercedes benz f1",
      // ── Audi F1 / Sauber ──
      "audi f1","audi f1 team","audi revolut","audi formula 1",
      "audi formula one","sauber","kick sauber","stake f1",
      "revolut f1","audi motorsport",
      // ── Alpine F1 ──
      "alpine f1","bwt alpine","alpine formula 1",
      // ── Generic ──
      "f1 team jersey","formula 1 jersey","racing team jersey",
      // ── Thai ──
      "เมอร์เซเดส","เมอร์ซีเดส","เปโตรนาส","ฟอร์มูล่า วัน","ฟอร์มูล่า1",
      "นักแข่ง","เกรดนักแข่ง","ออดี้","ออดี",
    ],
    chart:{ male:[["XS",83,87,72,77],["S",87,93,77,83],["M",93,101,83,90],["L",101,109,90,98],["XL",109,119,98,107],["2XL",119,131,107,117],["3XL",131,143,117,128]],
            female:[["XS",78,83,60,65],["S",83,89,65,71],["M",89,96,71,78],["L",96,104,78,86],["XL",104,113,86,94],["2XL",113,122,94,103]] }},
  puma:           { label:"Puma",          url:"https://us.puma.com/en/us/size-guide",
    // Puma makes Ferrari F1 team gear
    aliases:["ferrari","scuderia ferrari","ferrari f1","ferrari formula 1","เฟอร์รารี่"],
    chart:{ male:[["XS",82,87,67,72],["S",88,93,73,78],["M",94,99,79,84],["L",100,105,85,90],["XL",106,111,91,96],["2XL",112,117,97,102],["3XL",118,124,103,109]],
            female:[["XS",76,81,60,65],["S",82,87,66,71],["M",88,93,72,77],["L",94,99,78,83],["XL",100,106,84,90],["2XL",107,113,91,97]] }},
  // Castore makes Red Bull Racing & McLaren F1 team gear (2024-2026)
  castore: { label:"Castore", url:"https://castore.com/pages/size-guide",
    aliases:[
      "castore",
      // Red Bull Racing
      "red bull racing","oracle red bull","red bull f1","redbull racing","red bull formula 1",
      // McLaren F1
      "mclaren f1","mclaren formula 1","mclaren racing","mclaren team",
      // Williams
      "williams racing","williams f1",
      // Thai
      "เรดบูล","แมคลาเรน",
    ],
    chart:{ male:[["XS",84,89,70,75],["S",89,94,75,80],["M",94,100,80,86],["L",100,107,86,93],["XL",107,114,93,100],["2XL",114,122,100,108],["3XL",122,130,108,116]],
            female:[["XS",77,82,60,65],["S",82,87,65,70],["M",87,93,70,76],["L",93,100,76,83],["XL",100,108,83,91],["2XL",108,116,91,99]] }},
  "under-armour": { label:"Under Armour",  url:"https://www.underarmour.com/en-us/size-charts", aliases:["under armour","ua"],
    chart:{ male:[["XS",81,86,71,76],["S",86,91,76,81],["M",91,97,81,86],["L",97,104,86,94],["XL",104,112,94,101],["2XL",112,119,101,109],["3XL",119,127,109,116]],
            female:[["XS",79,84,62,67],["S",84,89,67,72],["M",89,95,72,78],["L",95,102,78,85],["XL",102,110,85,93],["2XL",110,118,93,101]] }},
  "new-balance":  { label:"New Balance",   url:"https://www.newbalance.com/size-charts", aliases:["new balance","nb"],
    chart:{ male:[["XS",81,86,71,76],["S",86,91,76,81],["M",91,97,81,86],["L",97,104,86,94],["XL",104,112,94,101],["2XL",112,119,101,109]],
            female:[["XS",78,83,61,66],["S",83,89,66,72],["M",89,95,72,78],["L",95,102,78,85],["XL",102,109,85,92],["2XL",109,117,92,100]] }},
  "north-face":   { label:"The North Face",url:"https://www.thenorthface.com/en-us/size-charts", aliases:["north face","tnf","the north face"],
    chart:{ male:[["XS",79,86,66,71],["S",86,94,71,79],["M",94,102,79,87],["L",102,110,87,95],["XL",110,119,95,104],["2XL",119,127,104,112],["3XL",127,135,112,120]],
            female:[["XS",76,84,61,69],["S",84,91,69,76],["M",91,99,76,84],["L",99,107,84,92],["XL",107,115,92,100],["2XL",115,124,100,109]] }},
  patagonia:      { label:"Patagonia",     url:"https://www.patagonia.com/size-charts",
    chart:{ male:[["XS",81,86,66,71],["S",86,94,71,79],["M",94,102,79,87],["L",102,110,87,96],["XL",110,119,96,104],["2XL",119,127,104,112],["3XL",127,135,112,120]],
            female:[["XS",76,81,61,66],["S",81,89,66,74],["M",89,97,74,82],["L",97,105,82,91],["XL",105,114,91,100],["2XL",114,122,100,109]] }},
  "ralph-lauren": { label:"Ralph Lauren",  url:"https://www.ralphlauren.com/size-charts", aliases:["ralph lauren","polo","polo ralph lauren"],
    chart:{ male:[["XS",81,86,71,76],["S",87,93,76,81],["M",94,100,82,87],["L",101,107,88,94],["XL",108,115,95,102],["2XL",116,124,103,111],["3XL",125,133,112,120]],
            female:[["XS",79,84,61,66],["S",85,90,67,72],["M",91,97,73,79],["L",98,104,80,86],["XL",105,112,87,94],["2XL",113,121,95,103]] }},
  uniqlo:         { label:"Uniqlo",        url:"https://www.uniqlo.com/us/en/size-charts.html",
    chart:{ male:[["XS",83,88,67,72],["S",88,93,72,77],["M",93,99,77,83],["L",100,106,84,90],["XL",107,112,91,96],["2XL",113,118,97,102],["3XL",119,124,103,108]],
            female:[["XS",76,81,58,63],["S",82,87,64,69],["M",88,93,70,75],["L",94,100,76,82],["XL",101,108,83,90],["2XL",109,116,91,98]] }},
  zara:           { label:"Zara",          url:"https://www.zara.com/us/en/size-guide-l1359.html",
    chart:{ male:[["XS",82,87,70,75],["S",88,93,76,81],["M",94,99,82,87],["L",100,106,88,94],["XL",107,113,95,101],["2XL",114,120,102,108]],
            female:[["XS",76,81,58,63],["S",82,87,64,69],["M",88,93,70,75],["L",94,100,76,82],["XL",101,108,83,90]] }},
  hm:             { label:"H&M",           url:"https://www2.hm.com/en_us/customer-service/size-guide.html", aliases:["h&m","h and m","hm"],
    chart:{ male:[["XS",81,86,71,76],["S",86,92,76,82],["M",92,98,82,88],["L",98,107,88,97],["XL",107,117,97,107],["2XL",117,127,107,117]],
            female:[["XS",76,80,58,62],["S",80,85,62,67],["M",85,91,67,73],["L",91,98,73,80],["XL",98,106,80,88],["2XL",106,114,88,96]] }},
  lululemon:      { label:"Lululemon",     url:"https://shop.lululemon.com/en/size-charts",
    chart:{ male:[["S",86,91,71,76],["M",91,97,76,81],["L",97,104,81,89],["XL",104,112,89,97],["2XL",112,120,97,106],["3XL",120,128,106,114]],
            female:[["XS",78,83,60,65],["S",83,88,65,70],["M",88,94,70,76],["L",94,101,76,83],["XL",101,108,83,91],["2XL",108,116,91,99]] }},
  gymshark:       { label:"Gymshark",      url:"https://uk.gymshark.com/pages/size-guide",
    chart:{ male:[["XS",81,86,66,71],["S",86,91,71,76],["M",91,97,76,82],["L",97,104,82,89],["XL",104,112,89,97],["2XL",112,120,97,105]],
            female:[["XS",76,81,58,63],["S",81,86,63,68],["M",86,91,68,73],["L",91,97,73,79],["XL",97,104,79,86],["2XL",104,112,86,94]] }},
  columbia:       { label:"Columbia",      url:"https://www.columbia.com/c/mens-fit-guide",
    chart:{ male:[["XS",81,88,69,74],["S",88,94,74,79],["M",94,100,79,85],["L",100,107,85,92],["XL",107,114,92,99],["2XL",114,122,99,107],["3XL",122,130,107,115]],
            female:[["XS",76,83,60,67],["S",83,88,67,72],["M",88,94,72,78],["L",94,102,78,86],["XL",102,110,86,94],["2XL",110,118,94,102]] }},
  levis:          { label:"Levi's",        url:"https://www.levi.com/US/en_US/size-charts", aliases:["levi's","levis","levi"],
    chart:{ male:[["XS",81,86,66,71],["S",86,92,71,77],["M",92,99,77,84],["L",99,107,84,92],["XL",107,116,92,101],["2XL",116,124,101,110],["3XL",124,132,110,118]],
            female:[["XS",76,82,58,64],["S",82,88,64,70],["M",88,94,70,77],["L",94,101,77,84],["XL",101,109,84,92],["2XL",109,117,92,100]] }},
  champion:       { label:"Champion",      url:"https://www.champion.com/pages/size-guide",
    chart:{ male:[["S",86,91,71,76],["M",91,97,76,81],["L",97,107,81,91],["XL",107,117,91,101],["2XL",117,127,101,111],["3XL",127,137,111,121]],
            female:[["XS",76,81,58,63],["S",81,87,63,69],["M",87,93,69,75],["L",93,100,75,82],["XL",100,108,82,90],["2XL",108,116,90,98]] }},
  carhartt:       { label:"Carhartt",      url:"https://www.carhartt.com/pages/size-guides",
    chart:{ male:[["S",86,94,76,84],["M",94,102,84,92],["L",102,110,92,100],["XL",110,118,100,108],["2XL",118,127,108,117],["3XL",127,135,117,125]],
            female:[["XS",79,84,63,68],["S",84,91,68,75],["M",91,99,75,83],["L",99,107,83,91],["XL",107,116,91,100],["2XL",116,124,100,109]] }},
  gap:            { label:"Gap",           url:"https://www.gap.com/products/mens-size-chart.jsp",
    chart:{ male:[["XS",81,86,66,71],["S",87,92,72,77],["M",93,99,78,84],["L",100,106,85,91],["XL",107,113,92,98],["2XL",114,120,99,105],["3XL",121,128,106,113]],
            female:[["XS",76,82,58,64],["S",83,88,65,70],["M",89,95,71,77],["L",96,102,78,84],["XL",103,110,85,92],["2XL",111,118,93,100]] }},
};

const BRAND_LIST = Object.entries(BRAND_DB).map(([id,b]) => ({
  id, label: b.label,
  search: [b.label, ...(b.aliases||[])].map(s => s.toLowerCase()),
}));

function searchBrands(q) {
  q = q.toLowerCase().trim();
  if (!q) return [];
  return BRAND_LIST.filter(b => b.search.some(s => s.includes(q)))
    .sort((a,b) => (a.search.some(s=>s.startsWith(q))?0:1)-(b.search.some(s=>s.startsWith(q))?0:1))
    .slice(0,7);
}

/* ── Size engine ────────────────────────────────────────── */
function matchSize(chestCm, waistCm, brandId, gender) {
  const chart = (BRAND_DB[brandId]?.chart||{})[gender]||[];
  for (const [label,cMin,cMax,wMin,wMax] of chart) {
    if (chestCm >= cMin && chestCm < cMax) {
      let fit = "true-to-size";
      if (waistCm < wMin)   fit = "waist slightly loose";
      else if (waistCm >= wMax) fit = "consider sizing up";
      return { size: label, fit };
    }
  }
  if (!chart.length) return { size:"N/A", fit:"no chart" };
  if (chestCm < chart[0][1]) return { size:chart[0][0], fit:"below smallest" };
  return { size:chart[chart.length-1][0], fit:"above largest" };
}

function convertSize(knownSize, fromId, toId, gender) {
  const row = ((BRAND_DB[fromId]?.chart||{})[gender]||[]).find(r=>r[0]===knownSize);
  if (!row) return null;
  return matchSize((row[1]+row[2])/2, (row[3]+row[4])/2, toId, gender);
}

/* Estimate measurements from height + weight */
function fromHeightWeight(heightCm, weightKg, gender) {
  const bmi = weightKg / Math.pow(heightCm/100, 2);
  const bmiOff = bmi - (gender==="female" ? 21.5 : 22.5);
  return {
    chestCm: Math.round((gender==="male" ? heightCm*0.52+bmiOff*1.8 : heightCm*0.50+bmiOff*1.7)*10)/10,
    waistCm: Math.round((gender==="male" ? heightCm*0.44+bmiOff*2.2 : heightCm*0.40+bmiOff*2.0)*10)/10,
    bmi: Math.round(bmi*10)/10,
    source: "hw",
  };
}

/* Reverse-calculate measurements from a known brand size */
function fromBrandSize(brandId, size, gender) {
  const row = ((BRAND_DB[brandId]?.chart||{})[gender]||[]).find(r=>r[0]===size);
  if (!row) return null;
  return {
    chestCm: Math.round(((row[1]+row[2])/2)*10)/10,
    waistCm: Math.round(((row[3]+row[4])/2)*10)/10,
    chestRange: `${row[1]}–${row[2]}`,
    waistRange: `${row[3]}–${row[4]}`,
    bmi: null,
    source: "brand",
    fromBrand: BRAND_DB[brandId]?.label,
    fromSize: size,
  };
}

/* ── Online fetch for unknown brands ────────────────────── */
async function fetchBrandOnline(brandName) {
  const slug = brandName.toLowerCase().replace(/[^a-z0-9]/g,'');
  const guesses = [
    `https://www.${slug}.com/size-guide`,
    `https://www.${slug}.com/pages/size-guide`,
    `https://www.${slug}.com/en-us/size-charts`,
    `https://www.${slug}.com/help/size_charts`,
  ];
  for (const url of guesses) {
    try {
      const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
                              { signal: AbortSignal.timeout(6000) });
      if (!res.ok) continue;
      const parsed = parseHtmlForSizes(await res.text());
      if (parsed) return { ...parsed, label: brandName, url, live: true };
    } catch { /* try next */ }
  }
  return null;
}

function parseHtmlForSizes(html) {
  const doc = new DOMParser().parseFromString(html,'text/html');
  for (const table of doc.querySelectorAll('table')) {
    if (!/\b(XS|small|medium|large|chest|bust)\b/i.test(table.textContent)) continue;
    const rows = []; let sizeCol=0, chestCol=1, headers=false;
    for (const tr of table.querySelectorAll('tr')) {
      const cells = [...tr.querySelectorAll('th,td')].map(c=>c.textContent.trim());
      if (!headers) {
        const h = cells.map(c=>c.toLowerCase());
        sizeCol = Math.max(0, h.findIndex(x=>/size|label/.test(x)));
        chestCol = Math.max(1, h.findIndex(x=>/chest|bust/.test(x)));
        headers = true; continue;
      }
      const m = (cells[chestCol]||'').replace(/"/g,'').match(/(\d+\.?\d*)\s*[-–]\s*(\d+\.?\d*)/);
      if (!m || !cells[sizeCol]) continue;
      let lo=parseFloat(m[1]), hi=parseFloat(m[2]);
      if (lo<60){ lo=Math.round(lo*2.54); hi=Math.round(hi*2.54); }
      rows.push([cells[sizeCol].toUpperCase(), lo, hi, lo-10, hi-10]);
    }
    if (rows.length>=3) return { chart:{ male:rows, female:rows } };
  }
  return null;
}

/* ── Natural-language product text parser ───────────────── */
// Extracts { brandId, size, confidence, detectedBrandLabel, detectedSizeRaw }
// Works with Thai + English mixed strings.
function parseProductText(text) {
  const raw  = text;
  const lower = text.toLowerCase();

  // ── 1. Extract size ──────────────────────────────────────
  // Priority order:
  //   a) Explicit label: "size L", "ไซส์ M", "sz XL"
  //   b) Multi-char size token: XL, XS, 2XL, 3XL, XXL (anywhere, case-insensitive)
  //   c) Uppercase-only single char: S, M, L (not 's' in "shirt" etc.)
  //   d) Written-out word: medium, large, small, extra large
  const WORD_SIZES = { 'extra small':'XS', 'extra-small':'XS', 'small':'S', 'medium':'M', 'large':'L', 'extra large':'XL', 'extra-large':'XL', 'extra xl':'XL' };

  // a) Explicit keyword prefix
  const labeledRe = /(?:size|ไซส์|ไซต์|ไซซ์|sz\.?|ขนาด)\s*:?\s*(3xl|2xl|xxl|xl|xs|[sml])\b/i;
  // b) Multi-char tokens (safe — always unambiguous)
  const multiRe   = /\b(3xl|2xl|xxl|xl|xs)\b/ig;
  // c) Uppercase single-char ONLY (capital S/M/L surrounded by non-alpha)
  const singleRe  = /(?<![a-zA-Z])([SML])(?![a-zA-Z])/g;

  let detectedSizeRaw = null;
  const ml = raw.match(labeledRe);
  if (ml) {
    detectedSizeRaw = ml[1];
  } else {
    const allMulti  = [...raw.matchAll(multiRe)];
    const allSingle = [...raw.matchAll(singleRe)];
    // Prefer the last multi-char match; fall back to last uppercase single
    if (allMulti.length)  detectedSizeRaw = allMulti[allMulti.length - 1][1];
    else if (allSingle.length) detectedSizeRaw = allSingle[allSingle.length - 1][1];
    else {
      // d) Written-out words
      for (const [word, sz] of Object.entries(WORD_SIZES)) {
        if (lower.includes(word)) { detectedSizeRaw = sz; }
      }
    }
  }

  let size = detectedSizeRaw
    ? detectedSizeRaw.toUpperCase().replace(/^XXL$/, '2XL')
    : null;

  // ── 2. Detect brand ──────────────────────────────────────
  // Score each brand: sum of keyword match lengths (longer = more specific)
  let bestId = null, bestScore = 0, bestLabel = null;

  for (const [id, brand] of Object.entries(BRAND_DB)) {
    const keywords = [brand.label, ...(brand.aliases || [])].map(k => k.toLowerCase());
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) score = Math.max(score, kw.length * kw.split(' ').length);
    }
    if (score > bestScore) { bestScore = score; bestId = id; bestLabel = brand.label; }
  }

  return {
    brandId:            bestId,
    detectedBrandLabel: bestLabel,
    size,
    detectedSizeRaw,
    confidence: bestScore > 4 ? 'high' : bestScore > 0 ? 'medium' : 'none',
  };
}

/* ── Brand-search widget ────────────────────────────────── */
function createBrandSearch(inputId, suggestId, onSelect) {
  const input = document.getElementById(inputId);
  const suggest = document.getElementById(suggestId);
  let fetchTimer = null;

  function renderSuggestions(brands) {
    if (!brands.length) { suggest.classList.add('hidden'); return; }
    suggest.innerHTML = brands.map(b=>`<div class="suggestion-item" data-id="${b.id}">${b.label}</div>`).join('');
    suggest.classList.remove('hidden');
    suggest.querySelectorAll('.suggestion-item').forEach(el =>
      el.addEventListener('mousedown', e => { e.preventDefault(); select(el.dataset.id, BRAND_DB[el.dataset.id].label); })
    );
  }

  function select(id, label) {
    input.value = label;
    suggest.classList.add('hidden');
    input.className = 'brand-input selected';
    onSelect(id, label, false);
  }

  input.addEventListener('input', () => {
    const q = input.value.trim();
    input.className = 'brand-input';
    onSelect(null, null, false);
    clearTimeout(fetchTimer);
    if (!q) { suggest.classList.add('hidden'); return; }
    const matches = searchBrands(q);
    renderSuggestions(matches);
    if (!matches.length) {
      fetchTimer = setTimeout(async () => {
        suggest.classList.add('hidden');
        input.className = 'brand-input fetching';
        onSelect(null, q, true);
        const result = await fetchBrandOnline(q);
        input.className = result ? 'brand-input selected' : 'brand-input error';
        if (result) {
          const id = '__live__' + q.toLowerCase().replace(/\s+/g,'-');
          BRAND_DB[id] = result;
          BRAND_LIST.push({ id, label:result.label, search:[result.label.toLowerCase()] });
          select(id, result.label);
        } else {
          onSelect(null, q, false);
        }
      }, 650);
    }
  });

  input.addEventListener('blur',  () => setTimeout(()=>suggest.classList.add('hidden'), 150));
  input.addEventListener('focus', () => { const q=input.value.trim(); if(q) renderSuggestions(searchBrands(q)); });
}

/* ── Results helpers ─────────────────────────────────────── */
const resultsEl = document.getElementById('results');
function clearResults() { resultsEl.innerHTML=''; resultsEl.classList.add('hidden'); }
function showResults(html) {
  resultsEl.innerHTML = html;
  resultsEl.classList.remove('hidden');
  resultsEl.scrollIntoView({ behavior:'smooth', block:'nearest' });
}
function showError(msg) { showResults(`<div class="error-box">${msg}</div>`); }

function fitColor(fit) {
  if (!fit) return '';
  if (fit.includes('true-to-size')) return 'good';
  if (fit.includes('loose') || fit.includes('sizing up') || fit.includes('above') || fit.includes('below')) return 'warn';
  return '';
}
function bmiLabel(b) { return b<18.5?'Underweight':b<25?'Normal':b<30?'Overweight':'Obese'; }
function cm2in(cm) { return Math.round(cm/2.54); }

function renderAllBrandSizes(chestCm, waistCm, gender) {
  return Object.entries(BRAND_DB).map(([id, brand]) => {
    const rec = matchSize(chestCm, waistCm, id, gender);
    const col = fitColor(rec.fit);
    return `<div class="brand-tile">
      <div class="tile-brand">${brand.label}</div>
      <div class="tile-size">${rec.size}</div>
      <div class="tile-fit ${col}">${rec.fit}</div>
    </div>`;
  }).join('');
}

function renderMeasurementCard(m) {
  const hasHW = m.source === 'hw';
  return `
  <div class="meas-card">
    <div class="meas-title">Your estimated measurements</div>
    <div class="meas-grid">
      <div class="meas-row">
        <span class="meas-label">Chest</span>
        <span class="meas-val">${m.chestCm} <span class="meas-unit">cm</span></span>
        <span class="meas-inch">${cm2in(m.chestCm)}"</span>
        ${m.chestRange ? `<span class="meas-range">(range ${m.chestRange} cm)</span>` : ''}
      </div>
      <div class="meas-row">
        <span class="meas-label">Waist</span>
        <span class="meas-val">${m.waistCm} <span class="meas-unit">cm</span></span>
        <span class="meas-inch">${cm2in(m.waistCm)}"</span>
        ${m.waistRange ? `<span class="meas-range">(range ${m.waistRange} cm)</span>` : ''}
      </div>
      ${hasHW ? `<div class="meas-row">
        <span class="meas-label">BMI</span>
        <span class="meas-val">${m.bmi}</span>
        <span class="meas-inch">${bmiLabel(m.bmi)}</span>
      </div>` : ''}
    </div>
    ${m.source==='brand' ? `<div class="meas-note">Based on ${m.fromBrand} ${m.fromSize} — midpoint of size range</div>` : ''}
    ${hasHW ? `<div class="meas-note">Estimated from height &amp; weight using body proportion model</div>` : ''}
  </div>`;
}

/* ══════════════════════════════════════════════════════════
   UI INIT
══════════════════════════════════════════════════════════ */

/* Tabs */
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(s=>s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
    clearResults();
  });
});

/* Gender toggles */
function setupToggles(sectionId, hiddenId, cb) {
  document.querySelectorAll(`#${sectionId} .toggle`).forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll(`#${sectionId} .toggle`).forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(hiddenId).value = btn.dataset.value;
      if (cb) cb();
    });
  });
}
setupToggles('tab-find', 'f-gender');
setupToggles('tab-convert', 'c-gender');

/* ── Mode switcher (Tab 1) ── */
let currentMode = 'hw';
const MODE_IDS = ['hw', 'brand', 'text'];
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
    MODE_IDS.forEach(id => {
      const el = document.getElementById('mode-' + id);
      if (el) el.classList.toggle('active', id === currentMode);
    });
    clearResults();
  });
});

/* ── Metric / Imperial ── */
let useMetric = true;
const metricRow  = document.querySelector('#mode-hw .two-col');
const imperialRow = document.getElementById('imperial-fields');
document.getElementById('btn-metric').addEventListener('click', ()=>{
  useMetric=true;
  document.getElementById('btn-metric').classList.add('active');
  document.getElementById('btn-imperial').classList.remove('active');
  metricRow.style.display=''; imperialRow.style.display='none';
});
document.getElementById('btn-imperial').addEventListener('click', ()=>{
  useMetric=false;
  document.getElementById('btn-imperial').classList.add('active');
  document.getElementById('btn-metric').classList.remove('active');
  metricRow.style.display='none'; imperialRow.style.display='';
});
function getHW() {
  if (useMetric) return { heightCm:parseFloat(document.getElementById('f-height').value), weightKg:parseFloat(document.getElementById('f-weight').value) };
  const ft=parseFloat(document.getElementById('f-feet').value)||0, inc=parseFloat(document.getElementById('f-inches').value)||0, lbs=parseFloat(document.getElementById('f-lbs').value)||0;
  return { heightCm:(ft*12+inc)*2.54, weightKg:lbs*0.453592 };
}

/* ── Brand search for Tab 1 (brand-size mode) ── */
let fBrandId = null;
createBrandSearch('f-brand-input','f-brand-suggestions', (id, label, fetching) => {
  fBrandId = id;
  const sizeField = document.getElementById('f-size-field');
  sizeField.style.display = id ? '' : 'none';
  if (id) populateSizeChips(id, document.getElementById('f-gender').value);
});

function populateSizeChips(brandId, gender) {
  const sizes = ((BRAND_DB[brandId]?.chart||{})[gender]||[]).map(r=>r[0]);
  const container = document.getElementById('f-size-chips');
  container.innerHTML = sizes.map(s=>`<button type="button" class="size-chip" data-size="${s}">${s}</button>`).join('');
  document.getElementById('f-brand-size').value = '';
  container.querySelectorAll('.size-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.size-chip').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('f-brand-size').value = btn.dataset.size;
    });
  });
}

/* ── Brand searches for Tab 2 ── */
let fromBrandId=null, toBrandId=null;
createBrandSearch('c-from-input','from-suggestions', (id,label,fetching)=>{
  fromBrandId=id;
  if(id) { const g=document.getElementById('c-gender').value; const sel=document.getElementById('c-size'); sel.innerHTML=((BRAND_DB[id]?.chart||{})[g]||[]).map(r=>`<option>${r[0]}</option>`).join(''); }
  updateHint();
});
createBrandSearch('c-to-input','to-suggestions', (id)=>{ toBrandId=id; updateHint(); });

function updateHint() {
  const hint = document.getElementById('convert-hint');
  if (fromBrandId && toBrandId) {
    hint.textContent = `Charts: ${BRAND_DB[fromBrandId]?.label} + ${BRAND_DB[toBrandId]?.label}`;
    hint.className = 'convert-hint ok';
  } else { hint.textContent=''; hint.className='convert-hint'; }
}

/* ── Form: Find My Size ── */
document.getElementById('form-find').addEventListener('submit', async e => {
  e.preventDefault();
  const gender = document.getElementById('f-gender').value;
  let m;

  if (currentMode === 'hw') {
    const { heightCm, weightKg } = getHW();
    if (!heightCm||!weightKg||isNaN(heightCm)||isNaN(weightKg)) return showError('Please fill in both height and weight.');
    if (heightCm<100||heightCm>230) return showError('Height should be 100–230 cm.');
    if (weightKg<30||weightKg>300)  return showError('Weight should be 30–300 kg.');
    m = fromHeightWeight(heightCm, weightKg, gender);

  } else if (currentMode === 'brand') {
    if (!fBrandId) return showError('Please select a brand first.');
    const size = document.getElementById('f-brand-size').value;
    if (!size) return showError('Please tap a size from the chips.');
    m = fromBrandSize(fBrandId, size, gender);
    if (!m) return showError('Could not find that size in the chart.');

  } else if (currentMode === 'text') {
    const rawText = document.getElementById('f-product-text').value.trim();
    if (!rawText) return showError('Please paste or type a product name.');

    const parsed = parseProductText(rawText);

    // Show parse feedback
    const parseEl = document.getElementById('f-parse-result');

    // ── Online fallback when built-in DB doesn't recognise the brand ──
    if (parsed.confidence === 'none' || !parsed.brandId) {
      // Extract a likely brand token from the text (longest ALLCAPS word, or first word)
      const brandGuess = rawText.match(/\b([A-Z][A-Z0-9\-]{2,})\b/)?.[1] || rawText.split(/\s+/)[0];
      parseEl.innerHTML = `<span class="parse-fail">🔍 Brand not in database — searching online for "<strong>${brandGuess}</strong>"…</span>`;
      parseEl.className = 'parse-result visible fail';

      const liveData = await fetchBrandOnline(brandGuess);
      if (liveData) {
        const tempId = '__live__' + brandGuess.toLowerCase().replace(/[^a-z0-9]/g, '-');
        BRAND_DB[tempId] = liveData;
        BRAND_LIST.push({ id: tempId, label: liveData.label, search: [liveData.label.toLowerCase()] });
        parsed.brandId = tempId;
        parsed.detectedBrandLabel = liveData.label;
        parsed.confidence = 'medium';
        parseEl.innerHTML = `<span class="parse-ok">🌐 Live data fetched: <strong>${liveData.label}</strong> · Size <strong>${parsed.size || '?'}</strong></span>`;
        parseEl.className = 'parse-result visible ok';
      } else {
        parseEl.innerHTML = `<span class="parse-fail">⚠️ Could not detect or fetch "<strong>${brandGuess}</strong>". Try the "Brand Size" tab to search manually.</span>`;
        parseEl.className = 'parse-result visible fail';
        return;
      }
    }
    if (!parsed.size) {
      parseEl.innerHTML = `<span class="parse-fail">⚠️ Brand detected as <strong>${parsed.detectedBrandLabel}</strong> but no size found (e.g. add "size M" to your text).</span>`;
      parseEl.className = 'parse-result visible fail';
      return;
    }

    // Normalise size: try the extracted size, then common alternates
    const sizeVariants = [parsed.size, parsed.size.replace('XXL','2XL'), parsed.size.replace('2XL','XXL')];
    const chart = (BRAND_DB[parsed.brandId]?.chart||{})[gender]||[];
    const validSizes = chart.map(r=>r[0]);
    const matchedSize = sizeVariants.find(s => validSizes.includes(s));

    if (!matchedSize) {
      parseEl.innerHTML = `<span class="parse-fail">⚠️ Detected <strong>${parsed.detectedBrandLabel}</strong> but size <strong>${parsed.size}</strong> is not in its chart. Available: ${validSizes.join(', ')}</span>`;
      parseEl.className = 'parse-result visible fail';
      return;
    }

    // Show success tag
    parseEl.innerHTML = `<span class="parse-ok">✓ Detected: <strong>${parsed.detectedBrandLabel}</strong> · Size <strong>${matchedSize}</strong></span>`;
    parseEl.className = 'parse-result visible ok';

    m = fromBrandSize(parsed.brandId, matchedSize, gender);
    if (!m) return showError('Could not reverse-calculate measurements.');
    // Annotate with parse source
    m.fromBrand = parsed.detectedBrandLabel;
    m.fromSize  = matchedSize;
    m.source    = 'brand';
  }

  showResults(`
    ${renderMeasurementCard(m)}
    <div class="section-title">Your size in every brand</div>
    <div class="brand-grid">${renderAllBrandSizes(m.chestCm, m.waistCm, gender)}</div>
  `);
});

/* ── Form: Convert ── */
document.getElementById('form-convert').addEventListener('submit', e => {
  e.preventDefault();
  const gender = document.getElementById('c-gender').value;
  const size   = document.getElementById('c-size').value;
  if (!fromBrandId) return showError('Please select the brand you know your size in.');
  if (!toBrandId)   return showError('Please select the brand to convert to.');
  if (fromBrandId===toBrandId) return showError('Pick two different brands.');
  const rec = convertSize(size, fromBrandId, toBrandId, gender);
  if (!rec) return showError(`Size ${size} not found.`);
  const col = fitColor(rec.fit);
  showResults(`
    <div class="convert-result">
      <div class="convert-label">${BRAND_DB[fromBrandId].label} ${size} → ${BRAND_DB[toBrandId].label}</div>
      <div class="size-big">${rec.size}</div>
      <div class="fit-note ${col}">${rec.fit}</div>
    </div>`);
});
