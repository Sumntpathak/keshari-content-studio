/* ===== Keshari Comedy Carousel — इंजन (रेंडर, एडिटर, एक्सपोर्ट) ===== */
const CS = { mode: 'news', id: 'a1', slide: 0, grid: false, cat: 'all', edits: {} };
const CM_KEY = 'kes.comedy.v1';
const CM_BRAND = 'KESHARI ECO SOLAR & ARCHITECT';
const CM_TAGLINE = 'Save Energy | Save Money | Save Nature';
const CM_THEME = 'हंसते-हंसते मिलेगी काम की जानकारी!';
const CM_SERVICES = [
  ['🏠', 'मकान का नक्शा – 2D / 3D'], ['🏗️', 'फ्रंट एलिवेशन डिज़ाइन'],
  ['🏛️', 'भवन अनुज्ञा / नक्शा पास'], ['📋', 'AVN व भवन स्वीकृतियाँ'],
  ['🌾', 'डायवर्सन व नामांतरण'], ['📜', 'खसरा, B-1, नक्शा व त्रुटि सुधार'],
  ['☀️', 'रूफटॉप सोलर – PM सूर्य घर'], ['🔌', 'ऑन/ऑफ-ग्रिड व नेट मीटरिंग']
];

function cmSave() { try { localStorage.setItem(CM_KEY, JSON.stringify({ edits: CS.edits, id: CS.id })); } catch (e) {} }
function cmLoad() {
  try {
    const s = JSON.parse(localStorage.getItem(CM_KEY) || 'null');
    if (s) { CS.edits = s.edits || {}; if (COMEDY.some(x => x.id === s.id)) CS.id = s.id; }
  } catch (e) {}
}
const cmBase = id => COMEDY.find(x => x.id === id) || COMEDY[0];
function cmScript(id) {
  const base = cmBase(id || CS.id);
  const e = CS.edits[base.id];
  return JSON.parse(JSON.stringify(e || base));
}
function cmEdit(fn) {
  const base = cmBase(CS.id);
  const cur = CS.edits[base.id] || JSON.parse(JSON.stringify(base));
  fn(cur);
  CS.edits[base.id] = cur;
  cmSave();
}
function cmSlides(sc) { return [{ t: 'cover' }, ...sc.slides, { t: 'end' }]; }
function cmCat(sc) { return CM_CATS[sc.cat]; }

/* ---------- slide parts ---------- */
const CM_EMAIL = 'keshariecosolararchitect@gmail.com';
function cmExpertAv(size) {
  return `<div class="cm-av e" style="width:${size}px;height:${size}px;background-image:url(${founderSrc()});background-size:${S.face.z}%;background-position:${S.face.x}% ${S.face.y}%"></div>`;
}
function cmCustAv(sc, size) {
  return `<div class="cm-av c" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.62)}px;line-height:1">${esc(sc.av)}</div>`;
}
function cmFrame(sc, idx, total, inner, last) {
  const c = cmCat(sc);
  const fc = FONT_CLASSES[S.font] || 'font-kh';
  return `
  <div class="cm-slide ${fc}" style="--kc:${c.c2};--c1:${c.c1};--c2:${c.c2};--tint:${c.tint}">
    <div class="cm-dots"></div>
    <div class="cm-top">
      <div class="cm-top-in">
        <img class="cm-logo" src="${A.klogo}" alt="Keshari">
        <div class="cm-prov"><div class="lbl">WAAREE<br>SOLAR PROVIDER</div><div class="sep"></div><img src="${A.wlogo}" alt="Waaree"></div>
      </div>
      <div class="cm-rainbow"></div>
    </div>
    <div class="cm-body">${inner}</div>
    <div class="cm-footer">
      <div class="cm-rainbow"></div>
      <div class="cm-footer-in">
        <div class="cm-ft-id">${cmExpertAv(92)}<div><b>इंजी. प्रिंस केशरी</b><small>केशरी इको सोलर &amp; आर्किटेक्ट</small><em>AUTHORISED SALES PARTNER</em></div></div>
        <div class="cm-ft-sep"></div>
        <div class="cm-ft-ct"><div class="ph">7898387061 | 9111875277</div><div class="em">${CM_EMAIL}</div><div class="ad">वाड्रफनगर, बलरामपुर, छत्तीसगढ़</div></div>
      </div>
    </div>
  </div>`;
}
const cmKick = (sc, idx, total, label) => {
  const c = cmCat(sc);
  return `<div class="cm-kick" style="--kc:${c.c2}"><div class="k">${label || `${c.icon} कॉमेडी • ${esc(c.name)}`}</div><div class="cm-page">${idx + 1}/${total}</div></div>`;
};

function cmCover(sc, idx, total) {
  return `
    ${cmKick(sc, idx, total)}
    <div class="cm-title" style="font-size:${(() => { const m = Math.max(sc.h1.length, sc.h2.length); return m <= 16 ? 104 : m <= 21 ? 90 : m <= 26 ? 76 : 66; })()}px"><span class="t1">${esc(sc.h1)}</span><span class="t2">${esc(sc.h2)}</span></div>
    <div class="cm-rule"></div>
    <div class="cm-faceoff">
      <div class="col">${cmCustAv(sc, 330)}<span class="cm-name">${esc(sc.who)}</span></div>
      <div class="cm-vs">💬</div>
      <div class="col">${cmExpertAv(330)}<span class="cm-name">इंजी. केशरी</span></div>
    </div>
    <div class="cm-sit">🎬 ${esc(sc.sit)}</div>`;
}
function cmChat(sc, s, idx, total) {
  const tot = (s.lines || []).reduce((a, l) => a + (l[1] || '').length, 0);
  const fs = tot <= 120 ? 56 : tot <= 170 ? 50 : tot <= 210 ? 45 : 41;
  const rows = (s.lines || []).map(([w, t]) => {
    if (w === 'n') return `<div class="cm-nar">🔊 ${esc(t)}</div>`;
    const cust = w === 'c';
    const who = cust
      ? `<div class="cm-who">${cmCustAv(sc, 148)}<span class="cm-name">${esc(sc.who.split(' ')[0])}</span></div>`
      : `<div class="cm-who">${cmExpertAv(148)}<span class="cm-name">इंजी. केशरी</span></div>`;
    return `<div class="cm-row ${cust ? 'c' : 'e'}">${who}<div class="cm-bub" style="font-size:${fs}px">${esc(t)}</div></div>`;
  }).join('');
  return `
    ${cmKick(sc, idx, total)}
    <div class="cm-capRow"><div class="cm-cap">${esc(s.cap || '')}</div><div class="cm-react">${esc(s.react || '😂')}</div></div>
    <div class="cm-chat">${rows}</div>`;
}
function cmInfo(sc, s, idx, total) {
  const n = (s.pts || []).length, tot = (s.pts || []).join('').length;
  const fs = n >= 5 || tot > 170 ? 37 : 43, pad = n >= 5 ? 11 : 18;
  const pts = (s.pts || []).map((p, i) => `<div class="cm-pt" style="font-size:${fs}px;padding:${pad}px 24px"><i>${i + 1}</i><div>${esc(p)}</div></div>`).join('');
  return `
    ${cmKick(sc, idx, total, '💡 काम की जानकारी')}
    <div class="cm-info-title">${esc(s.title)}</div>
    <div class="cm-pts">${pts}</div>
    <div class="cm-tipRow">${cmExpertAv(116)}<div class="cm-tip">${esc(s.tip || CM_TIPS[sc.cat])}</div></div>
    ${s.note ? `<div class="cm-note">${esc(s.note)}</div>` : ''}`;
}
function cmEnd(sc, idx, total) {
  return `
    ${cmKick(sc, idx, total, '📞 संपर्क करें')}
    <div class="cm-end-h">सवाल हो तो<span>सीधे पूछें!</span></div>
    <div class="cm-ph-row">
      <div class="cm-ph-col">
        <div class="cm-ph"><i>📞</i>7898387061</div>
        <div class="cm-ph wa"><i>💬</i>9111875277</div>
      </div>
      ${cmExpertAv(230)}
    </div>
    <div class="cm-tagpill">🌿 ${CM_TAGLINE}</div>
    <div class="cm-svc-h">★ हमारी सेवाएँ ★</div>
    <div class="cm-svc">${CM_SERVICES.map(([i, t]) => `<div><em>${i}</em><span>${esc(t)}</span></div>`).join('')}</div>`;
}
function cmRenderSlide(sc, i) {
  const slides = cmSlides(sc);
  const s = slides[i];
  let inner = '';
  const n = slides.length;
  if (s.t === 'cover') inner = cmCover(sc, i, n);
  else if (s.t === 'chat') inner = cmChat(sc, s, i, n);
  else if (s.t === 'info') inner = cmInfo(sc, s, i, n);
  else inner = cmEnd(sc, i, n);
  return cmFrame(sc, i, slides.length, inner, s.t === 'end');
}

/* ---------- caption / video script ---------- */
function cmCaption(sc) {
  const info = sc.slides.find(s => s.t === 'info');
  const c = cmCat(sc);
  const L = [
    `😂 ${sc.h1} ${sc.h2}`, '',
    sc.sit, '',
    '👉 पूरी कहानी के लिए स्वाइप करें – हँसते-हँसते काम की जानकारी पाएँ!', ''
  ];
  if (info) {
    L.push(`💡 ${info.title}`);
    info.pts.forEach(p => L.push(`✅ ${p}`));
    if (info.note) L.push(info.note);
    L.push('');
  }
  L.push(
    `🏢 ${CM_BRAND}`, `🌿 ${CM_TAGLINE}`, '',
    '🛠️ सेवाएँ: मकान नक्शा (2D/3D) • भवन अनुज्ञा/नक्शा पास • डायवर्सन-नामांतरण • खसरा/B-1/त्रुटि सुधार • रूफटॉप सोलर (PM सूर्य घर)', '',
    '📞 7898387061 | 💬 WhatsApp: 9111875277',
    '📍 वाड्रफनगर, जिला- बलरामपुर (छत्तीसगढ़)', '',
    `${c.tags} #KeshariEcoSolar #Balrampur #Wadrafnagar #Comedy #Reels`
  );
  return L.join('\n');
}
function cmVideoScript(sc) {
  const c = cmCat(sc);
  const L = [`🎬 वीडियो/रील स्क्रिप्ट – ${sc.h1} ${sc.h2}`, `श्रेणी: ${c.name}`, `पात्र: ${sc.who} (ग्राहक)  |  इंजी. केशरी (सलाहकार)`, `सीन: ${sc.sit}`, ''];
  sc.slides.forEach((s, i) => {
    if (s.t === 'chat') {
      L.push(`--- दृश्य ${i + 1} --- ${s.cap || ''}  [रिएक्शन: ${s.react || ''}]`);
      s.lines.forEach(([w, t]) => L.push(`${w === 'c' ? sc.who : w === 'e' ? 'इंजी. केशरी' : '(आवाज़)'}: ${t}`));
    } else if (s.t === 'info') {
      L.push('', `--- काम की जानकारी --- ${s.title}`);
      s.pts.forEach(p => L.push(` • ${p}`));
      if (s.note) L.push(s.note);
    }
    L.push('');
  });
  L.push('--- अंतिम कार्ड ---', `${CM_BRAND} | ${CM_TAGLINE}`, 'संपर्क: 7898387061 | WhatsApp 9111875277 | वाड्रफनगर, बलरामपुर (छ.ग.)');
  return L.join('\n');
}

/* ---------- canvas ---------- */
function renderComedyCanvas() {
  const vp = $('#slideViewport');
  if (!vp) return;
  const sc = cmScript();
  const total = cmSlides(sc).length;
  if (CS.slide >= total) CS.slide = 0;
  S.slideIdx = CS.grid ? 'all' : 0;
  if (CS.grid) {
    vp.innerHTML = cmSlides(sc).map((_, i) => `<div class="cm-thumb" data-i="${i}">${cmRenderSlide(sc, i)}</div>`).join('');
    updateCanvasScale();
    vp.className = 'cm-grid-view';
    const fit = () => vp.querySelectorAll('.cm-thumb').forEach(t => {
      const w = t.clientWidth || 300;
      t.firstElementChild.style.transform = `scale(${w / 1080})`;
    });
    fit(); requestAnimationFrame(fit);
    vp.querySelectorAll('.cm-thumb').forEach(t => t.onclick = () => { CS.grid = false; CS.slide = +t.dataset.i; cmSyncTabs(); renderComedyCanvas(); });
  } else {
    vp.innerHTML = cmRenderSlide(sc, CS.slide);
    updateCanvasScale();
  }
  cmFillPanel();
}
function cmSyncTabs() {
  const sc = cmScript();
  const slides = cmSlides(sc);
  const box = $('#cmTabs');
  const names = slides.map((s, i) => s.t === 'cover' ? '🎬 कवर' : s.t === 'info' ? '💡 जानकारी' : s.t === 'end' ? '📞 संपर्क' : `${i}`);
  box.innerHTML = names.map((n, i) => `<button type="button" class="slide-tab${!CS.grid && CS.slide === i ? ' active' : ''}" data-i="${i}">${n}</button>`).join('') +
    `<button type="button" class="slide-tab${CS.grid ? ' active' : ''}" data-i="all">📑 सभी</button>`;
  box.querySelectorAll('.slide-tab').forEach(b => b.onclick = () => {
    if (b.dataset.i === 'all') CS.grid = true; else { CS.grid = false; CS.slide = +b.dataset.i; }
    cmSyncTabs(); renderComedyCanvas();
  });
}

/* ---------- left pane ---------- */
function cmBuildList() {
  const pane = $('#pane-comedy');
  const cats = [['all', '📚 सभी (12)'], ...Object.entries(CM_CATS).map(([k, v]) => [k, `${v.icon} ${v.name.split(' ')[0]}`])];
  pane.innerHTML = `
    <div style="font-size:11px;font-weight:700;color:var(--mute);text-transform:uppercase;margin-bottom:8px">कॉमेडी + ज्ञान कैरोसेल (हर कैरोसेल = 7 स्लाइड)</div>
    <div class="cm-cat-chips">${cats.map(([k, n]) => `<button type="button" class="cm-cat-chip${CS.cat === k ? ' active' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
    <div id="cmList"></div>
    <div class="grp" style="margin-top:12px">
      <button type="button" class="btn" id="cmZipAll" style="width:100%;justify-content:center">🗂️ सभी 12 कैरोसेल की ZIP</button>
      <div style="font-size:11.5px;color:var(--mute);margin-top:6px;line-height:1.4">हर कैरोसेल के फोल्डर में PNG स्लाइड्स + कैप्शन + वीडियो/रील स्क्रिप्ट होगी।</div>
    </div>`;
  pane.querySelectorAll('.cm-cat-chip').forEach(b => b.onclick = () => { CS.cat = b.dataset.k; cmBuildList(); });
  const list = pane.querySelector('#cmList');
  COMEDY.filter(x => CS.cat === 'all' || x.cat === CS.cat).forEach(x => {
    const c = CM_CATS[x.cat];
    const b = el(`<button type="button" class="cm-script-card${x.id === CS.id ? ' active' : ''}" style="--cc:${c.c1}"><b>${esc(CS.edits[x.id] ? CS.edits[x.id].h1 : x.h1)} ${esc(x.h2)}</b><span>${c.icon} ${esc(c.name)} • ${esc(x.who)}</span></button>`);
    b.onclick = () => { CS.id = x.id; CS.slide = 0; CS.grid = false; cmSave(); cmBuildList(); cmSyncTabs(); renderComedyCanvas(); };
    list.appendChild(b);
  });
  pane.querySelector('#cmZipAll').onclick = cmZipAll;
}

/* ---------- right editor ---------- */
const CM_ROLE = { c: 'c', e: 'e', n: 'n' };
function cmLinesToText(lines) { return (lines || []).map(([w, t]) => `${w}: ${t}`).join('\n'); }
function cmTextToLines(txt) {
  const out = [];
  txt.split('\n').forEach(l => {
    if (!l.trim()) return;
    const m = l.match(/^\s*([cen])\s*[:：]\s*(.*)$/i);
    if (m) out.push([m[1].toLowerCase(), m[2]]);
    else if (out.length) out[out.length - 1][1] += ' ' + l.trim();
    else out.push(['c', l.trim()]);
  });
  return out;
}
function cmFillPanel() {
  const p = $('#comedyPanel');
  if (!p) return;
  const sc = cmScript();
  const slides = cmSlides(sc);
  const s = slides[CS.slide] || slides[0];
  const act = document.activeElement;
  if (p.contains(act) && (act.tagName === 'INPUT' || act.tagName === 'TEXTAREA')) { return; } // typing: don't clobber
  let slideEd = '';
  if (!CS.grid && s.t === 'chat') {
    slideEd = `
      <div class="fld"><label>सीन / स्टेज-डायरेक्शन</label><input type="text" id="cm_cap" value="${esc(s.cap)}"></div>
      <div class="fld"><label>रिएक्शन इमोजी</label><input type="text" id="cm_react" value="${esc(s.react)}"></div>
      <div class="fld"><label>संवाद (c = ग्राहक, e = इंजी. केशरी, n = आवाज़/नैरेटर)</label><textarea id="cm_lines" rows="8">${esc(cmLinesToText(s.lines))}</textarea></div>`;
  } else if (!CS.grid && s.t === 'info') {
    slideEd = `
      <div class="fld"><label>जानकारी का शीर्षक</label><input type="text" id="cm_ititle" value="${esc(s.title)}"></div>
      <div class="fld"><label>पॉइंट्स (हर लाइन एक पॉइंट)</label><textarea id="cm_pts" rows="7">${esc((s.pts || []).join('\n'))}</textarea></div>
      <div class="fld"><label>भैया की सलाह (खाली = ऑटो)</label><input type="text" id="cm_tip" value="${esc(s.tip || '')}"></div>
      <div class="fld"><label>फुटनोट / डिस्क्लेमर</label><input type="text" id="cm_note" value="${esc(s.note || '')}"></div>`;
  } else if (!CS.grid) {
    slideEd = `<div class="cm-hint">यह ऑटो स्लाइड है – कवर के शब्द ऊपर के फील्ड से और संपर्क कार्ड सीधे कोड से बनता है।</div>`;
  }
  p.innerHTML = `
    <h2>😂 कॉमेडी कैरोसेल एडिटर</h2>
    <div class="fld"><label>हेडलाइन (काली)</label><input type="text" id="cm_h1" value="${esc(sc.h1)}"></div>
    <div class="fld"><label>हेडलाइन (रंगीन)</label><input type="text" id="cm_h2" value="${esc(sc.h2)}"></div>
    <div class="row2">
      <div class="fld"><label>ग्राहक का नाम</label><input type="text" id="cm_who" value="${esc(sc.who)}"></div>
      <div class="fld"><label>ग्राहक अवतार</label><input type="text" id="cm_av" value="${esc(sc.av)}"></div>
    </div>
    <div class="fld"><label>सीन का परिचय (कवर)</label><textarea id="cm_sit" rows="3">${esc(sc.sit)}</textarea></div>
    <div class="grp"><div style="font-size:11px;font-weight:700;color:var(--amber);margin-bottom:8px">✏️ स्लाइड ${CS.grid ? '—' : CS.slide + 1} का एडिट</div>${slideEd}</div>
    <div class="grp">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <b style="font-size:12px;color:var(--mute);text-transform:uppercase">कैप्शन + हैशटैग्स</b>
        <div style="display:flex;gap:6px">
          <button class="btn" id="cm_copyCap" type="button" style="padding:3px 9px;font-size:11px">📋 Copy</button>
          <button class="btn success" id="cm_waCap" type="button" style="padding:3px 9px;font-size:11px">📱 WhatsApp</button>
        </div>
      </div>
      <textarea id="cm_caption" rows="9" style="font-size:12.5px;line-height:1.4">${esc(cmCaption(sc))}</textarea>
    </div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="btn" id="cm_reset" type="button" style="flex:1;justify-content:center">बदलाव हटाएं</button>
      <button class="btn" id="cm_vscript" type="button" style="flex:1;justify-content:center">🎬 स्क्रिप्ट TXT</button>
    </div>`;
  const live = (id, fn) => { const n = p.querySelector('#' + id); if (n) n.oninput = ev => { cmEdit(sc2 => fn(sc2, ev.target.value)); cmRefresh(); }; };
  live('cm_h1', (x, v) => { x.h1 = v; }); live('cm_h2', (x, v) => { x.h2 = v; });
  live('cm_who', (x, v) => { x.who = v; }); live('cm_av', (x, v) => { x.av = v; });
  live('cm_sit', (x, v) => { x.sit = v; });
  live('cm_cap', (x, v) => { x.slides[CS.slide - 1].cap = v; });
  live('cm_react', (x, v) => { x.slides[CS.slide - 1].react = v; });
  live('cm_lines', (x, v) => { x.slides[CS.slide - 1].lines = cmTextToLines(v); });
  live('cm_ititle', (x, v) => { x.slides[CS.slide - 1].title = v; });
  live('cm_pts', (x, v) => { x.slides[CS.slide - 1].pts = v.split('\n').filter(l => l.trim()); });
  live('cm_tip', (x, v) => { x.slides[CS.slide - 1].tip = v; });
  live('cm_note', (x, v) => { x.slides[CS.slide - 1].note = v; });
  p.querySelector('#cm_copyCap').onclick = () => navigator.clipboard.writeText(p.querySelector('#cm_caption').value).then(() => toast('कैप्शन कॉपी हो गया!'));
  p.querySelector('#cm_waCap').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent(p.querySelector('#cm_caption').value), '_blank');
  p.querySelector('#cm_reset').onclick = () => { delete CS.edits[CS.id]; cmSave(); cmBuildList(); renderComedyCanvas(); toast('इस कैरोसेल के बदलाव हटा दिए गए'); };
  p.querySelector('#cm_vscript').onclick = () => saveBlob(new Blob([cmVideoScript(cmScript())], { type: 'text/plain;charset=utf-8' }), `${CS.id}_video-script.txt`);
}
let cmTimer = null;
function cmRefresh() {
  clearTimeout(cmTimer);
  cmTimer = setTimeout(() => {
    const vp = $('#slideViewport');
    const sc = cmScript();
    if (!CS.grid) { vp.innerHTML = cmRenderSlide(sc, CS.slide); updateCanvasScale(); } else renderComedyCanvas();
    const cap = $('#cm_caption'); if (cap && document.activeElement !== cap) cap.value = cmCaption(sc);
  }, 60);
}

/* ---------- export ---------- */
async function cmToCanvas(sc, i) {
  const stage = $('#stage');
  stage.innerHTML = cmRenderSlide(sc, i);
  const node = stage.firstElementChild;
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  await Promise.all([...node.querySelectorAll('img')].map(im => im.decode ? im.decode().catch(() => {}) : 0));
  const canvas = await html2canvas(node, { scale: 1, width: 1080, height: 1350, windowWidth: 1080, useCORS: true, logging: false, backgroundColor: null });
  stage.innerHTML = '';
  return canvas;
}
async function cmZipScript(folder, sc) {
  const n = cmSlides(sc).length;
  for (let i = 0; i < n; i++) folder.file(`slide${i + 1}.png`, await blobOf(await cmToCanvas(sc, i)));
  folder.file('caption.txt', cmCaption(sc));
  folder.file('video-script.txt', cmVideoScript(sc));
}
async function cmZipAll() {
  toast('सभी 12 कैरोसेल की ZIP बन रही है… (कुछ मिनट लगेंगे)');
  try {
    const z = new JSZip();
    for (const b of COMEDY) {
      const sc = cmScript(b.id);
      await cmZipScript(z.folder(`${b.id}_${b.cat}`), sc);
      toast(`तैयार: ${b.h1} (${COMEDY.indexOf(b) + 1}/${COMEDY.length})`);
    }
    saveBlob(await z.generateAsync({ type: 'blob' }), 'keshari-comedy-carousels-all.zip');
    toast('ZIP डाउनलोड हो गई!');
  } catch (err) { toast('ZIP विफल: ' + err.message); }
}
function cmHookExports() {
  const wrap = (id, fn) => {
    const b = $(id); const old = b.onclick;
    b.onclick = ev => (CS.mode === 'comedy' ? fn(ev) : old && old.call(b, ev));
  };
  wrap('#btnCopySlide', async () => {
    toast('स्लाइड कॉपी हो रही है…');
    try {
      const canvas = await cmToCanvas(cmScript(), CS.grid ? 0 : CS.slide);
      canvas.toBlob(async blob => {
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); toast('इमेज क्लिपबोर्ड में कॉपी हो गई! Ctrl+V करें'); }
        catch (e) { toast('क्लिपबोर्ड एक्सेस नहीं मिल सका'); }
      }, 'image/png');
    } catch (err) { toast('इमेज तैयार नहीं हो सकी: ' + err.message); }
  });
  wrap('#btnDlSlide', async () => {
    const i = CS.grid ? 0 : CS.slide;
    toast(`स्लाइड ${i + 1} डाउनलोड हो रही है…`);
    try { saveBlob(await blobOf(await cmToCanvas(cmScript(), i)), `${CS.id}_slide${i + 1}.png`); toast('PNG डाउनलोड हो गई!'); }
    catch (err) { toast('डाउनलोड विफल: ' + err.message); }
  });
  wrap('#btnDlPost', async () => {
    toast('सभी स्लाइड्स तैयार हो रही हैं…');
    try {
      const sc = cmScript();
      for (let i = 0; i < cmSlides(sc).length; i++) saveBlob(await blobOf(await cmToCanvas(sc, i)), `${CS.id}_slide${i + 1}.png`);
      toast('सभी PNGs डाउनलोड हो गईं!');
    } catch (err) { toast('डाउनलोड विफल: ' + err.message); }
  });
  wrap('#btnDlAllZip', async () => {
    toast('इस कैरोसेल की ZIP बन रही है…');
    try { const z = new JSZip(); await cmZipScript(z.folder(CS.id), cmScript()); saveBlob(await z.generateAsync({ type: 'blob' }), `keshari-comedy-${CS.id}.zip`); toast('ZIP डाउनलोड हो गई!'); }
    catch (err) { toast('ZIP विफल: ' + err.message); }
  });
  wrap('#btnWhatsApp', () => window.open('https://wa.me/?text=' + encodeURIComponent(cmCaption(cmScript())), '_blank'));
}

/* ---------- mode switch ---------- */
function cmSetMode(m) {
  CS.mode = m;
  const on = m === 'comedy';
  document.body.classList.toggle('mode-comedy', on);
  $('#modeNews').classList.toggle('active', !on);
  $('#modeComedy').classList.toggle('active', on);
  const nav = document.querySelector('.top-date-nav'); if (nav) nav.style.display = on ? 'none' : '';
  const right = document.querySelector('.studio-right');
  [...right.children].forEach(ch => { if (ch.id !== 'comedyPanel') ch.style.display = on ? 'none' : ''; });
  $('#comedyPanel').hidden = !on;
  const lab = (id, t) => { const s = $(id).querySelectorAll('span'); if (s[1]) s[1].textContent = t; };
  lab('#btnDlPost', on ? 'सभी PNGs' : 'तीनों PNGs'); lab('#btnDlAllZip', on ? 'ZIP' : 'दैनिक ZIP');
  const tabBtn = document.querySelector(`.left-tab-btn[data-tab="${on ? 'comedy' : 'calendar'}"]`);
  if (tabBtn) tabBtn.click();
  if (on && S.font === 'rz') { S.font = 'kh'; try { buildFontChips(); } catch (e) {} }
  if (on) { cmBuildList(); cmSyncTabs(); renderComedyCanvas(); }
  else { S.slideIdx = 0; $$('.slide-tab').forEach(b => b.classList.toggle('active', b.dataset.slide == '0')); renderAll(); }
  try { localStorage.setItem('kes.mode', m); } catch (e) {}
}

/* ---------- wiring (overrides for comedy mode) ---------- */
const _cmRenderCanvas = renderCanvas;
renderCanvas = function () { return CS.mode === 'comedy' ? renderComedyCanvas() : _cmRenderCanvas(); };
const _cmRenderAll = renderAll;
renderAll = function () { return CS.mode === 'comedy' ? (cmBuildList(), cmSyncTabs(), renderComedyCanvas()) : _cmRenderAll(); };
const _cmUpdateScale = updateCanvasScale;
updateCanvasScale = function () {
  _cmUpdateScale();
  const vp = $('#slideViewport');
  if (CS.mode === 'comedy' && vp && S.slideIdx === 'all') { vp.className = 'cm-grid-view'; }
};

function cmInit() {
  cmLoad();
  const nav = document.querySelector('.top-date-nav');
  nav.insertAdjacentHTML('beforebegin', '<div class="mode-switch"><button type="button" id="modeNews" class="active">📰 अख़बारी</button><button type="button" id="modeComedy">😂 कॉमेडी</button></div>');
  const tabs = document.querySelector('.slide-tabs');
  tabs.insertAdjacentHTML('afterend', '<div class="slide-tabs cm-tabs" id="cmTabs"></div>');
  const right = document.querySelector('.studio-right');
  const panel = document.createElement('div'); panel.id = 'comedyPanel'; panel.hidden = true; right.appendChild(panel);
  const lt = document.querySelector('.left-tabs');
  lt.insertAdjacentHTML('afterbegin', '<button type="button" class="left-tab-btn" data-tab="comedy">😂 कॉमेडी (12)</button>');
  const lc = document.querySelector('.left-content');
  const pane = document.createElement('div'); pane.className = 'tab-pane'; pane.id = 'pane-comedy'; pane.hidden = true; lc.appendChild(pane);
  // the left tab buttons were already bound in setupEvents, so bind the new one explicitly
  lt.querySelector('[data-tab="comedy"]').onclick = () => {
    $$('.left-tab-btn').forEach(b => b.classList.remove('active'));
    $$('.tab-pane').forEach(x => x.hidden = true);
    lt.querySelector('[data-tab="comedy"]').classList.add('active'); pane.hidden = false;
  };
  $('#modeNews').onclick = () => cmSetMode('news');
  $('#modeComedy').onclick = () => cmSetMode('comedy');
  cmHookExports();
  window.addEventListener('keydown', e => {
    if (CS.mode !== 'comedy' || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.stopImmediatePropagation();
    const n = cmSlides(cmScript()).length;
    CS.grid = false; CS.slide = (CS.slide + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
    cmSyncTabs(); renderComedyCanvas();
  }, true);
  let m = 'news'; try { m = localStorage.getItem('kes.mode') || 'news'; } catch (e) {}
  if (m === 'comedy') cmSetMode('comedy');
}
