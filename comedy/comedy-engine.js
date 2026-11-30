/* ===== Keshari Comedy Carousel — इंजन (रेंडर, एडिटर, एक्सपोर्ट) ===== */
const CS = { mode: 'news', id: 'g1', slide: 0, grid: false, cat: 'all', edits: {} };
const CM_KEY = 'kes.comedy.v1';
const CM_BRAND = 'KESHARI ECO SOLAR & ARCHITECT';
const CM_TAGLINE = 'Save Energy | Save Money | Save Nature';
const CM_THEME = 'हंसते-हंसते मिलेगी काम की जानकारी!';
const CM_SERVICES = [
  ['home', 'मकान का नक्शा – 2D / 3D'], ['elev', 'फ्रंट एलिवेशन डिज़ाइन'],
  ['bank', 'भवन अनुज्ञा / नक्शा पास'], ['list', 'AVN व भवन स्वीकृतियाँ'],
  ['wheat', 'डायवर्सन व नामांतरण'], ['doc', 'खसरा, B-1, नक्शा व त्रुटि सुधार'],
  ['sun', 'रूफटॉप सोलर – PM सूर्य घर'], ['plug', 'ऑन/ऑफ-ग्रिड व नेट मीटरिंग']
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

/* ---------- slide parts (बिना इमोजी – सभी आइकन/पात्र SVG कोड से) ---------- */
const CM_EMAIL = 'keshariecosolararchitect@gmail.com';
const CM_GOLD = '#c8861d';
function cmExpertAv(size) {
  return `<div class="cm-av e" style="width:${size}px;height:${size}px;background-image:url(${founderSrc()});background-size:${S.face.z}%;background-position:${S.face.x}% ${S.face.y}%"></div>`;
}
function cmCustAv(sc, size) {
  return `<div class="cm-av c" style="width:${size}px;height:${size}px">${cmChar(sc.av, size - 10)}</div>`;
}
function cmFrame(sc, idx, total, inner) {
  const c = cmCat(sc);
  const fc = FONT_CLASSES[S.font] || 'font-ns';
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
        <div class="cm-ft-ct"><div class="ph">7898387061 | 9111875277</div>
          <div class="em">${cmIc('mail', 22, '#f5b94a')}<span>${CM_EMAIL}</span></div>
          <div class="ad">${cmIc('pin', 22, '#f5b94a')}<span>वाड्रफनगर, बलरामपुर, छत्तीसगढ़</span></div></div>
      </div>
    </div>
  </div>`;
}
const cmKick = (sc, idx, total, icon, label) => {
  const c = cmCat(sc);
  return `<div class="cm-kick" style="--kc:${c.c2}"><div class="k">${icon === null ? '' : cmIc(icon || c.ic, 34, c.c2, 2.2)}<span>${label || `कॉमेडी • ${esc(c.name)}`}</span></div><div class="cm-page">${idx + 1}/${total}</div></div>`;
};

function cmCover(sc, idx, total) {
  const m = Math.max(sc.h1.length, sc.h2.length);
  const fs = m <= 16 ? 100 : m <= 21 ? 88 : m <= 26 ? 74 : 64;
  return `
    ${cmKick(sc, idx, total)}
    <div class="cm-title" style="font-size:${fs}px"><span class="t1">${esc(sc.h1)}</span><span class="t2">${esc(sc.h2)}</span></div>
    <div class="cm-rule"></div>
    <div class="cm-faceoff">
      <div class="col">${cmCustAv(sc, 320)}<span class="cm-name">${esc(sc.who)}</span></div>
      <div class="cm-vs">${cmIc('chat', 84, CM_GOLD, 1.6)}</div>
      <div class="col">${cmExpertAv(320)}<span class="cm-name">इंजी. केशरी</span></div>
    </div>
    <div class="cm-sit"><div class="lb">${cmIc('clap', 30, CM_GOLD, 2.2)}<span>आज का सीन</span></div>${esc(sc.sit)}</div>`;
}
function cmChat(sc, s, idx, total) {
  const tot = (s.lines || []).reduce((a, l) => a + (l[1] || '').length, 0);
  const fs = tot <= 120 ? 52 : tot <= 170 ? 47 : tot <= 210 ? 43 : 40;
  const rows = (s.lines || []).map(([w, t]) => {
    if (w === 'n') return `<div class="cm-nar">${esc(t)}</div>`;
    const cust = w === 'c';
    const who = cust
      ? `<div class="cm-who">${cmCustAv(sc, 148)}<span class="cm-name">${esc(sc.who.split(' ')[0])}</span></div>`
      : `<div class="cm-who">${cmExpertAv(148)}<span class="cm-name">इंजी. केशरी</span></div>`;
    return `<div class="cm-row ${cust ? 'c' : 'e'}">${who}<div class="cm-bub" style="font-size:${fs}px">${esc(t)}</div></div>`;
  }).join('');
  return `
    ${cmKick(sc, idx, total)}
    <div class="cm-capRow"><div class="cm-cap">${esc(s.cap || '')}</div><div class="cm-react">${cmReact(s.react || 'laugh', 116)}</div></div>
    <div class="cm-chat">${rows}</div>`;
}
function cmInfo(sc, s, idx, total) {
  const n = (s.pts || []).length, tot = (s.pts || []).join('').length;
  const fs = n >= 5 || tot > 170 ? 36 : 41, pad = n >= 5 ? 12 : 20;
  const pts = (s.pts || []).map((p, i) => `<div class="cm-pt" style="font-size:${fs}px;padding:${pad}px 26px"><i>${i + 1}</i><div>${esc(p)}</div></div>`).join('');
  return `
    ${cmKick(sc, idx, total, 'bulb', 'काम की जानकारी')}
    <div class="cm-info-title">${esc(s.title)}</div>
    <div class="cm-pts">${pts}</div>
    <div class="cm-tipRow">${cmExpertAv(104)}<div class="cm-tip">${esc(s.tip || CM_TIPS[sc.cat])}</div></div>
    ${s.note ? `<div class="cm-note">${esc(s.note)}</div>` : ''}`;
}
function cmEnd(sc, idx, total) {
  const ic = (n, bg) => `<i style="background:${bg}">${cmIc(n, 38, '#fff', 2.2)}</i>`;
  return `
    ${cmKick(sc, idx, total, 'phone', 'संपर्क करें')}
    <div class="cm-end-h">सवाल हो तो<span>सीधे पूछें!</span></div>
    <div class="cm-ph-row">
      <div class="cm-ph-col">
        <div class="cm-ph">${ic('phone', CM_GOLD)}7898387061</div>
        <div class="cm-ph">${ic('wa', '#16a34a')}9111875277</div>
      </div>
      ${cmExpertAv(200)}
    </div>
    <div class="cm-tagpill">${cmIc('leaf', 34, '#f5b94a', 2)}<span>${CM_TAGLINE}</span></div>
    <div class="cm-svc-h">${cmIc('star', 24, CM_GOLD, 2)}<span>हमारी सेवाएँ</span>${cmIc('star', 24, CM_GOLD, 2)}</div>
    <div class="cm-svc">${CM_SERVICES.map(([i, t]) => `<div>${cmIc(i, 38, CM_NAVY, 1.9)}<span>${esc(t)}</span></div>`).join('')}</div>`;
}

/* ---------- रोडमैप (guide) स्लाइड्स: बिना बॉर्डर, टाइपोग्राफी-आधारित ---------- */
const CM_ORDER = ['कागज़', 'नाम', 'उपयोग', 'नक्शा', 'अनुमति', 'निर्माण', 'सोलर'];
function cmGuideCover(sc, idx, total) {
  const m = Math.max(sc.h1.length, sc.h2.length);
  const fs = m <= 14 ? 112 : m <= 20 ? 96 : 80;
  const pill = [['ruler', 'नक्शा'], ['bank', 'अनुमति'], ['wheat', 'जमीन'], ['sun', 'सोलर']];
  return `
    ${cmKick(sc, idx, total, 'map', 'सम्पूर्ण गाइड • 7 कदम')}
    <div class="cm-title" style="font-size:${fs}px"><span class="t1">${esc(sc.h1)}</span><span class="t2">${esc(sc.h2)}</span></div>
    <div class="cm-rule"></div>
    <div class="gd-hook">${esc(sc.sit)}</div>
    <div class="gd-pillars">${pill.map(([i, t]) => `<div>${cmIc(i, 96, CM_GOLD, 1.6)}<span>${t}</span></div>`).join('')}</div>`;
}
function cmRoadmap(sc, s, idx, total) {
  const steps = sc.slides.filter(x => x.t === 'step');
  const rows = steps.map(x => `<div class="gd-rm"><i>${x.n}</i><span>${esc(x.title.split(' (')[0].split(' – ')[0])}</span></div>`).join('');
  return `
    ${cmKick(sc, idx, total, 'list', 'रोडमैप')}
    <div class="cm-info-title">${esc(s.title || 'पूरा रास्ता, एक नज़र में')}</div>
    <div class="gd-rms">${rows}</div>
    <div class="gd-flow">${CM_ORDER.map(w => `<b>${w}</b>`).join(cmIc('arrow', 28, CM_GOLD, 2.4))}</div>`;
}
function cmStep(sc, s, idx, total) {
  const n = String(s.n).padStart(2, '0');
  const steps = sc.slides.filter(x => x.t === 'step').length;
  const long = (s.pts || []).join('').length > 150;
  const pf = long ? 38 : 42;
  const pts = (s.pts || []).map(p => `<div class="gd-pt">${cmIc('check', 42, CM_GOLD, 2.8)}<span style="font-size:${pf}px">${esc(p)}</span></div>`).join('');
  return `
    ${cmKick(sc, idx, total, null, `कदम ${s.n} / ${steps}`)}
    <div class="gd-head">${cmIc(s.ic || 'check', 130, CM_GOLD, 1.5)}<div class="gd-num">${n}</div></div>
    <div class="gd-title">${esc(s.title)}</div>
    <div class="gd-body">${esc(s.body)}</div>
    <div class="gd-pts">${pts}</div>
    <div class="gd-tip">${cmIc('bulb', 40, '#f5b94a', 2)}<span>${esc(s.tip || CM_TIPS.guide)}</span></div>
    ${s.note ? `<div class="cm-note">${esc(s.note)}</div>` : ''}`;
}
function cmSummary(sc, s, idx, total) {
  const rows = (s.items || []).map(([ic, t, d]) => `<div class="gd-sm"><i>${cmIc(ic, 56, '#fff', 2)}</i><div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join('');
  return `
    ${cmKick(sc, idx, total, 'check', 'निष्कर्ष')}
    <div class="cm-info-title">${esc(s.title)}</div>
    <div class="gd-sms">${rows}</div>
    <div class="gd-flow">${CM_ORDER.map(w => `<b>${w}</b>`).join(cmIc('arrow', 28, CM_GOLD, 2.4))}</div>`;
}

function cmRenderSlide(sc, i) {
  const slides = cmSlides(sc);
  const s = slides[i];
  let inner = '';
  const n = slides.length;
  if (s.t === 'cover') inner = sc.kind === 'guide' ? cmGuideCover(sc, i, n) : cmCover(sc, i, n);
  else if (s.t === 'roadmap') inner = cmRoadmap(sc, s, i, n);
  else if (s.t === 'step') inner = cmStep(sc, s, i, n);
  else if (s.t === 'summary') inner = cmSummary(sc, s, i, n);
  else if (s.t === 'chat') inner = cmChat(sc, s, i, n);
  else if (s.t === 'info') inner = cmInfo(sc, s, i, n);
  else inner = cmEnd(sc, i, n);
  return cmFrame(sc, i, slides.length, inner);
}

/* ---------- caption / video script ---------- */
function cmCaption(sc) {
  if (sc.kind === 'guide') return cmGuideCaption(sc);
  const info = sc.slides.find(s => s.t === 'info');
  const c = cmCat(sc);
  const L = [`${sc.h1} ${sc.h2}`, '', sc.sit, '', 'पूरी कहानी के लिए स्वाइप करें – हँसते-हँसते काम की जानकारी पाएँ!', ''];
  if (info) {
    L.push(`काम की जानकारी: ${info.title}`);
    info.pts.forEach(p => L.push(`• ${p}`));
    if (info.note) L.push(info.note);
    L.push('');
  }
  L.push(
    CM_BRAND, CM_TAGLINE, '',
    'सेवाएँ: मकान नक्शा (2D/3D) • भवन अनुज्ञा/नक्शा पास • डायवर्सन-नामांतरण • खसरा/B-1/त्रुटि सुधार • रूफटॉप सोलर (PM सूर्य घर)', '',
    'कॉल: 7898387061 | WhatsApp: 9111875277', `ईमेल: ${CM_EMAIL}`,
    'वाड्रफनगर, जिला- बलरामपुर (छत्तीसगढ़)', '',
    `${c.tags} #KeshariEcoSolar #Balrampur #Wadrafnagar #Comedy #Reels`
  );
  return L.join('\n');
}
function cmVideoScript(sc) {
  if (sc.kind === 'guide') return cmGuideScript(sc);
  const c = cmCat(sc);
  const L = [`वीडियो/रील स्क्रिप्ट – ${sc.h1} ${sc.h2}`, `श्रेणी: ${c.name}`, `पात्र: ${sc.who} (ग्राहक)  |  इंजी. केशरी (सलाहकार)`, `सीन: ${sc.sit}`, ''];
  sc.slides.forEach((s, i) => {
    if (s.t === 'chat') {
      L.push(`--- दृश्य ${i + 1} --- ${s.cap || ''}  [रिएक्शन: ${CM_REACTS[s.react] || s.react || ''}]`);
      s.lines.forEach(([w, t]) => L.push(`${w === 'c' ? sc.who : w === 'e' ? 'इंजी. केशरी' : '(आवाज़)'}: ${t}`));
    } else if (s.t === 'info') {
      L.push('', `--- काम की जानकारी --- ${s.title}`);
      s.pts.forEach(p => L.push(` • ${p}`));
      if (s.note) L.push(s.note);
    }
    L.push('');
  });
  L.push('--- अंतिम कार्ड ---', `${CM_BRAND} | ${CM_TAGLINE}`, `संपर्क: 7898387061 | WhatsApp 9111875277 | ${CM_EMAIL} | वाड्रफनगर, बलरामपुर (छ.ग.)`);
  return L.join('\n');
}


function cmGuideCaption(sc) {
  const steps = sc.slides.filter(x => x.t === 'step');
  const L = [`${sc.h1} – ${sc.h2}`, '', sc.sit, '', 'सातों कदम (सेव करके रखें):'];
  steps.forEach(x => L.push(`${x.n}. ${x.title} – ${x.body}`));
  L.push('', `सही क्रम: ${CM_ORDER.join(' > ')}`, '', 'सब्सिडी की दरें व सरकारी नियम समय-समय पर बदल सकते हैं; स्थानीय निकाय के अनुसार प्रक्रिया अलग हो सकती है।', '',
    CM_BRAND, CM_TAGLINE, '', 'सेवाएँ: मकान नक्शा (2D/3D) • भवन अनुज्ञा/नक्शा पास • डायवर्सन-नामांतरण • खसरा/B-1/त्रुटि सुधार • रूफटॉप सोलर (PM सूर्य घर)', '',
    'कॉल: 7898387061 | WhatsApp: 9111875277', `ईमेल: ${CM_EMAIL}`, 'वाड्रफनगर, जिला- बलरामपुर (छत्तीसगढ़)', '',
    `${cmCat(sc).tags} #Balrampur #Wadrafnagar`);
  return L.join('\n');
}
function cmGuideScript(sc) {
  const steps = sc.slides.filter(x => x.t === 'step');
  let t = 0; const mm = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
  const seg = (name, sec, vo, visual, screen) => { const a = t; t += sec; return [`[${mm(a)} – ${mm(t)}]  ${name}`, `वॉइसओवर : ${vo}`, `स्क्रीन टेक्स्ट : ${screen}`, `विज़ुअल  : ${visual}`, ''].join('\n'); };
  const out = [
    `वीडियो स्क्रिप्ट – ${sc.h1}: ${sc.h2}`,
    'फॉर्मेट : एक्सप्लेनर वीडियो (YouTube / Facebook), ~2 मिनट 20 सेकंड • वर्टिकल 9:16 में भी चलेगा (रील के लिए: हुक + कदम 4, 5, 7 + आउट्रो ≈ 60 सेकंड)',
    'टोन : शांत, भरोसेमंद, आम बोलचाल की हिंदी (स्थानीय लहज़े के साथ) • बैकग्राउंड म्यूज़िक हल्का',
    'वॉइसओवर : इंजी. प्रिंस केशरी (या स्टूडियो वॉइस)', '',
    seg('हुक', 12, sc.hook, sc.hookVisual, `${sc.h1} – ${sc.h2}`)
  ];
  steps.forEach(x => out.push(seg(`कदम ${x.n} – ${x.title}`, x.sec || 12, x.vo, x.visual, `${x.n}. ${x.title}  |  ` + (x.pts || []).join('  •  '))));
  out.push(seg('आउट्रो + संपर्क', 14, sc.outro, sc.outroVisual, `${CM_BRAND}  |  ${CM_TAGLINE}  |  7898387061 • 9111875277`));
  out.push(`कुल अवधि ≈ ${mm(t)}`, '', 'ध्यान दें: सब्सिडी की दरें, स्वीकृति की सूची और प्रक्रिया सरकारी/स्थानीय निर्देशों के अनुसार बदल सकती है – प्रकाशन से पहले एक बार मिलान कर लें।');
  return out.join('\n');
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
  const names = slides.map((s, i) => s.t === 'cover' ? 'कवर' : s.t === 'info' ? 'जानकारी' : s.t === 'end' ? 'संपर्क' : s.t === 'roadmap' ? 'रास्ता' : s.t === 'step' ? `${s.n}` : s.t === 'summary' ? 'फायदा' : `${i}`);
  box.innerHTML = names.map((n, i) => `<button type="button" class="slide-tab${!CS.grid && CS.slide === i ? ' active' : ''}" data-i="${i}">${n}</button>`).join('') +
    `<button type="button" class="slide-tab${CS.grid ? ' active' : ''}" data-i="all">सभी</button>`;
  box.querySelectorAll('.slide-tab').forEach(b => b.onclick = () => {
    if (b.dataset.i === 'all') CS.grid = true; else { CS.grid = false; CS.slide = +b.dataset.i; }
    cmSyncTabs(); renderComedyCanvas();
  });
}

/* ---------- left pane ---------- */
function cmBuildList() {
  const pane = $('#pane-comedy');
  const cats = [['all', `सभी (${COMEDY.length})`], ...Object.entries(CM_CATS).map(([k, v]) => [k, `${v.name.split(' ')[0]}`])];
  pane.innerHTML = `
    <div style="font-size:11px;font-weight:700;color:var(--mute);text-transform:uppercase;margin-bottom:8px">कंटेंट लाइब्रेरी – जानकारी + कॉमेडी कैरोसेल</div>
    <div class="cm-cat-chips">${cats.map(([k, n]) => `<button type="button" class="cm-cat-chip${CS.cat === k ? ' active' : ''}" data-k="${k}">${n}</button>`).join('')}</div>
    <div id="cmList"></div>
    <div class="grp" style="margin-top:12px">
      <button type="button" class="btn" id="cmZipAll" style="width:100%;justify-content:center">🗂️ सभी कैरोसेल की ZIP</button>
      <div style="font-size:11.5px;color:var(--mute);margin-top:6px;line-height:1.4">हर कैरोसेल के फोल्डर में PNG स्लाइड्स + कैप्शन + वीडियो/रील स्क्रिप्ट होगी।</div>
    </div>`;
  pane.querySelectorAll('.cm-cat-chip').forEach(b => b.onclick = () => { CS.cat = b.dataset.k; cmBuildList(); });
  const list = pane.querySelector('#cmList');
  COMEDY.filter(x => CS.cat === 'all' || x.cat === CS.cat).forEach(x => {
    const c = CM_CATS[x.cat];
    const b = el(`<button type="button" class="cm-script-card${x.id === CS.id ? ' active' : ''}" style="--cc:${c.c1}"><b>${esc(CS.edits[x.id] ? CS.edits[x.id].h1 : x.h1)} ${esc(x.h2)}</b><span>${esc(c.name)}${x.who ? ' • ' + esc(x.who) : ' • वीडियो स्क्रिप्ट सहित'}</span></button>`);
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
      <div class="fld"><label>रिएक्शन (चेहरा / आइकन)</label><select id="cm_react">${Object.entries(CM_REACTS).map(([k, v]) => `<option value="${k}"${k === s.react ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
      <div class="fld"><label>संवाद (c = ग्राहक, e = इंजी. केशरी, n = आवाज़/नैरेटर)</label><textarea id="cm_lines" rows="8">${esc(cmLinesToText(s.lines))}</textarea></div>`;
  } else if (!CS.grid && s.t === 'step') {
    slideEd = `
      <div class="fld"><label>कदम का शीर्षक</label><input type="text" id="cm_stitle" value="${esc(s.title)}"></div>
      <div class="fld"><label>एक लाइन विवरण</label><textarea id="cm_sbody" rows="2">${esc(s.body)}</textarea></div>
      <div class="fld"><label>पॉइंट्स (हर लाइन एक)</label><textarea id="cm_spts" rows="5">${esc((s.pts || []).join('\n'))}</textarea></div>
      <div class="fld"><label>सलाह पट्टी</label><input type="text" id="cm_stip" value="${esc(s.tip || '')}"></div>
      <div class="fld"><label>फुटनोट</label><input type="text" id="cm_snote" value="${esc(s.note || '')}"></div>
      <div class="fld"><label>वॉइसओवर (वीडियो स्क्रिप्ट)</label><textarea id="cm_svo" rows="4">${esc(s.vo || '')}</textarea></div>
      <div class="fld"><label>विज़ुअल निर्देश</label><textarea id="cm_svis" rows="2">${esc(s.visual || '')}</textarea></div>`;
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
    ${sc.kind === 'guide' ? '' : `<div class="row2">
      <div class="fld"><label>ग्राहक का नाम</label><input type="text" id="cm_who" value="${esc(sc.who)}"></div>
      <div class="fld"><label>ग्राहक पात्र</label><select id="cm_av">${Object.entries(CM_CHARS).map(([k, v]) => `<option value="${k}"${k === sc.av ? ' selected' : ''}>${v.n}</option>`).join('')}</select></div>
    </div>`}
    <div class="fld"><label>${sc.kind === 'guide' ? 'हुक (कवर पर)' : 'सीन का परिचय (कवर)'}</label><textarea id="cm_sit" rows="3">${esc(sc.sit)}</textarea></div>
    <div class="grp"><div style="font-size:11px;font-weight:700;color:var(--amber);margin-bottom:8px">✏️ स्लाइड ${CS.grid ? '—' : CS.slide + 1} का एडिट</div>${slideEd || '<div class="cm-hint">यह ऑटो स्लाइड है।</div>'}</div>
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
  const live = (id, fn) => { const n = p.querySelector('#' + id); if (n) n.oninput = n.onchange = ev => { cmEdit(sc2 => fn(sc2, ev.target.value)); cmRefresh(); }; };
  live('cm_h1', (x, v) => { x.h1 = v; }); live('cm_h2', (x, v) => { x.h2 = v; });
  live('cm_who', (x, v) => { x.who = v; }); live('cm_av', (x, v) => { x.av = v; });
  live('cm_sit', (x, v) => { x.sit = v; });
  live('cm_cap', (x, v) => { x.slides[CS.slide - 1].cap = v; });
  live('cm_react', (x, v) => { x.slides[CS.slide - 1].react = v; });
  live('cm_lines', (x, v) => { x.slides[CS.slide - 1].lines = cmTextToLines(v); });
  live('cm_stitle', (x, v) => { x.slides[CS.slide - 1].title = v; }); live('cm_sbody', (x, v) => { x.slides[CS.slide - 1].body = v; });
  live('cm_spts', (x, v) => { x.slides[CS.slide - 1].pts = v.split('\n').filter(l => l.trim()); });
  live('cm_stip', (x, v) => { x.slides[CS.slide - 1].tip = v; }); live('cm_snote', (x, v) => { x.slides[CS.slide - 1].note = v; });
  live('cm_svo', (x, v) => { x.slides[CS.slide - 1].vo = v; }); live('cm_svis', (x, v) => { x.slides[CS.slide - 1].visual = v; });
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
  toast('सभी कैरोसेल की ZIP बन रही है… (कुछ मिनट लगेंगे)');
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
  if (on && S.font === 'rz') { S.font = 'ns'; try { buildFontChips(); } catch (e) {} }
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
  nav.insertAdjacentHTML('beforebegin', '<div class="mode-switch"><button type="button" id="modeNews" class="active">📰 अख़बारी</button><button type="button" id="modeComedy">🎬 कंटेंट</button></div>');
  const tabs = document.querySelector('.slide-tabs');
  tabs.insertAdjacentHTML('afterend', '<div class="slide-tabs cm-tabs" id="cmTabs"></div>');
  const right = document.querySelector('.studio-right');
  const panel = document.createElement('div'); panel.id = 'comedyPanel'; panel.hidden = true; right.appendChild(panel);
  const lt = document.querySelector('.left-tabs');
  lt.insertAdjacentHTML('afterbegin', '<button type="button" class="left-tab-btn" data-tab="comedy">🎬 कंटेंट</button>');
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
