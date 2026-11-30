/* ===== Keshari Comedy Carousel — कोड से बने आइकन, पात्र (characters) और रिएक्शन (बिना इमोजी) ===== */
const CM_NAVY = '#0b1f3a';
const CM_ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  bank: '<path d="M3 9l9-6 9 6z"/><path d="M6 11v7M10 11v7M14 11v7M18 11v7"/><path d="M3 21h18"/>',
  wheat: '<path d="M12 22V9"/><path d="M12 9c-3 0-4-2-4-5 3 0 4 2 4 5z"/><path d="M12 9c3 0 4-2 4-5-3 0-4 2-4 5z"/><path d="M12 15c-3 0-4-2-4-5 3 0 4 2 4 5z"/><path d="M12 15c3 0 4-2 4-5-3 0-4 2-4 5z"/><path d="M12 9V3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M19.100 4.900L17 7M7 17l-2.100 2.100"/>',
  phone: '<path d="M5 3h4l2 5-2.500 1.500a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>',
  wa: '<path d="M21 12a8 8 0 01-11.700 7L4 20l1.200-4.500A8 8 0 1121 12z"/><path d="M9 9c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 01-1.800-1.800l.8-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 22s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.500 10.800V16h7v-2.200A6 6 0 0012 3z"/>',
  check: '<path d="M4 12.500l5 5L20 6.500"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  brick: '<rect x="2" y="5" width="20" height="14" rx="1"/><path d="M2 12h20M8 5v7M16 5v7M12 12v7"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 19h20"/>',
  rupee: '<path d="M7 5h11M7 9h11M7 5c6 0 8 2 8 4s-2 4-8 4l8 7"/>',
  thumbs: '<path d="M7 11v9H4v-9z"/><path d="M7 11l4-8c2 0 3 1.500 2.500 3.500L13 9h6a2 2 0 012 2.300l-1 6A2 2 0 0118 19H7"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  folder: '<path d="M3 6a2 2 0 012-2h4l2 3h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4"/>',
  plug: '<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 01-12 0z"/><path d="M12 17v5"/>',
  calc: '<rect x="5" y="2" width="14" height="20" rx="2"/><rect x="8" y="5" width="8" height="4"/><path d="M8 13h2M14 13h2M8 17h2M14 17h2"/>',
  refresh: '<path d="M20 11a8 8 0 00-14-4L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0014 4l2-2"/><path d="M20 20v-5h-5"/>',
  elev: '<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
  clap: '<path d="M3 10h18v10H3z"/><path d="M3 10l2-5 14-1 2 6"/><path d="M8 5l2 5M13 4l2 6"/>',
  leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19l8-8"/>',
  star: '<path d="M12 3l2.800 5.800 6.200.9-4.500 4.400 1.100 6.200L12 17.400l-5.600 2.900 1.100-6.200L3 9.700l6.200-.9z"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9.500h8M8 12.500h5"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>'
};
function cmIc(name, size = 32, color = CM_NAVY, sw = 2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex:none">${CM_ICONS[name] || ''}</svg>`;
}

/* ---- ग्राहक पात्र (कार्टून चेहरे) ---- */
const CM_CHARS = {
  elder:   { n: 'बुज़ुर्ग काका', skin: '#e3b08a', hair: '#dcdcdc', style: 'bald', stache: '#e8e8e8', brow: '#cfcfcf', shirt: '#f3ead2', wrinkles: 1 },
  beard:   { n: 'दाढ़ी वाले भैया', skin: '#c88e63', hair: '#1b1b1b', style: 'short', beard: '#1b1b1b', stache: '#1b1b1b', brow: '#1b1b1b', shirt: '#3b82c4' },
  boy:     { n: 'लड़का', skin: '#e3ad80', hair: '#1b1b1b', style: 'messy', brow: '#1b1b1b', shirt: '#f08a24' },
  man:     { n: 'मूँछ वाले भैया', skin: '#d3a074', hair: '#1b1b1b', style: 'short', stache: '#1b1b1b', brow: '#1b1b1b', shirt: '#2f9e5b' },
  youth:   { n: 'चश्मे वाला युवक', skin: '#cc9468', hair: '#1b1b1b', style: 'swept', glasses: 1, brow: '#1b1b1b', shirt: '#7c5cc4' },
  farmer:  { n: 'किसान भैया', skin: '#b97c52', hat: 1, stache: '#2a2a2a', brow: '#2a2a2a', shirt: '#6aa84f', straps: 1 },
  farmer2: { n: 'किसान (पीला)', skin: '#c28a5e', hat: 1, brow: '#2a2a2a', shirt: '#e0a33a', straps: 1 },
  curly:   { n: 'घुंघराले बाल', skin: '#d19a6d', hair: '#1b1b1b', style: 'curly', brow: '#1b1b1b', shirt: '#d64545' },
  grey:    { n: 'चश्मे वाले अंकल', skin: '#e3b08a', hair: '#bfc4cc', style: 'short', glasses: 1, stache: '#bfc4cc', brow: '#aab0b8', shirt: '#8c2f39' }
};
function cmChar(key, size) {
  const c = CM_CHARS[key] || CM_CHARS.man;
  const hairSvg = {
    short: `<path d="M54 86c-3-42 26-56 46-56s49 14 46 56c-8-20-20-28-46-28S62 66 54 86z" fill="${c.hair}"/>`,
    bald: `<path d="M54 92c-4-18 0-30 6-38l4 24zM146 92c4-18 0-30-6-38l-4 24z" fill="${c.hair}"/>`,
    messy: `<path d="M54 86c-3-40 26-52 46-52s49 12 46 52c-8-20-20-26-46-26S62 66 54 86z" fill="${c.hair}"/><path d="M62 50l8-16 8 14 10-18 8 16 10-16 8 16 12-12 2 20z" fill="${c.hair}"/>`,
    swept: `<path d="M52 88c-4-46 30-60 54-56 28 2 44 26 42 56-6-16-14-24-30-26-22 8-48 6-66 26z" fill="${c.hair}"/>`,
    curly: [[62, 62], [80, 46], [102, 40], [124, 46], [140, 62], [52, 84], [148, 84], [100, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c.hair}"/>`).join('')
  };
  const hat = `<ellipse cx="100" cy="64" rx="84" ry="16" fill="#e6c46b" stroke="#b8923a" stroke-width="4"/><path d="M58 62c0-36 20-48 42-48s42 12 42 48z" fill="#efd27d" stroke="#b8923a" stroke-width="4"/><rect x="58" y="50" width="84" height="9" fill="#a0522d"/>`;
  const mouthCol = c.beard ? '#f6dccd' : '#7a2d2d';
  const eye = x => `<ellipse cx="${x}" cy="96" rx="9" ry="7.500" fill="#fff"/><circle cx="${x}" cy="96" r="4.500" fill="#1b1b1b"/>`;
  const brow = (x, d) => `<path d="M${x - 14} 82q14-9 ${d}" stroke="${c.brow}" stroke-width="5.500" fill="none" stroke-linecap="round"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200">
    <path d="M18 200c0-36 32-54 82-54s82 18 82 54z" fill="${c.shirt}"/>
    ${c.straps ? '<path d="M62 160v40M138 160v40" stroke="#2f5d8a" stroke-width="12"/>' : ''}
    <rect x="86" y="130" width="28" height="28" fill="${c.skin}"/><path d="M82 152l18 20 18-20" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="4"/>
    <circle cx="54" cy="100" r="9" fill="${c.skin}"/><circle cx="146" cy="100" r="9" fill="${c.skin}"/>
    <ellipse cx="100" cy="96" rx="46" ry="54" fill="${c.skin}"/>
    ${c.beard ? `<path d="M55 110c0 40 20 58 45 58s45-18 45-58c-6 18-14 22-22 22-12-8-34-8-46 0-8 0-14-4-22-22z" fill="${c.beard}"/>` : ''}
    ${c.hat ? '' : (hairSvg[c.style] || '')}
    ${eye(80)}${eye(120)}${brow(80, '28 -2')}${brow(120, '28 2').replace('M106', 'M106')}
    ${c.glasses ? '<circle cx="80" cy="96" r="15" fill="rgba(255,255,255,.22)" stroke="#222" stroke-width="4"/><circle cx="120" cy="96" r="15" fill="rgba(255,255,255,.22)" stroke="#222" stroke-width="4"/><path d="M95 96h10" stroke="#222" stroke-width="4"/>' : ''}
    <path d="M100 100c-4 10-6 15 0 17" stroke="rgba(0,0,0,.35)" fill="none" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M82 130q18 13 36 0" stroke="${mouthCol}" stroke-width="4.500" fill="none" stroke-linecap="round"/>
    ${c.stache ? `<path d="M76 124q12-12 24-5 12-7 24 5q-12 7-24 0-12 7-24 0z" fill="${c.stache}"/>` : ''}
    ${c.wrinkles ? '<path d="M64 108q4 3 8 0M128 108q4 3 8 0M70 70q30-8 60 0" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none" stroke-linecap="round"/>' : ''}
    ${c.hat ? hat : ''}
  </svg>`;
}

/* ---- रिएक्शन बैज: चेहरे (expressions) + आइकन ---- */
const CM_FACES = {
  shock: `<path d="M24 28q10-9 22 0M54 28q10-9 22 0" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="36" cy="46" r="9" fill="#fff" stroke="${CM_NAVY}" stroke-width="3"/><circle cx="64" cy="46" r="9" fill="#fff" stroke="${CM_NAVY}" stroke-width="3"/><circle cx="36" cy="46" r="3.500" fill="${CM_NAVY}"/><circle cx="64" cy="46" r="3.500" fill="${CM_NAVY}"/><ellipse cx="50" cy="74" rx="8" ry="11" fill="#7a2d2d" stroke="${CM_NAVY}" stroke-width="3"/>`,
  think: `<path d="M24 34h20M56 28q10-8 20 0" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="38" cy="46" r="4.500" fill="${CM_NAVY}"/><circle cx="66" cy="44" r="4.500" fill="${CM_NAVY}"/><path d="M36 72h18q8 0 12-6" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  worry: `<path d="M24 38l20-8M76 38L56 30" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="36" cy="48" r="4.500" fill="${CM_NAVY}"/><circle cx="64" cy="48" r="4.500" fill="${CM_NAVY}"/><path d="M34 76q16-14 32 0" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M82 20q9 13 0 19-9-6 0-19z" fill="#5bb8f5" stroke="${CM_NAVY}" stroke-width="2.500"/>`,
  laugh: `<path d="M24 46q12-14 24 0M52 46q12-14 24 0" stroke="${CM_NAVY}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 60h48c0 20-10 30-24 30S26 80 26 60z" fill="#7a2d2d" stroke="${CM_NAVY}" stroke-width="3"/><path d="M36 82q14-10 28 0q-14 8-28 0z" fill="#e8736a"/>`,
  love: `<path d="M36 54l-10-10a5.500 5.500 0 018-8l2 2 2-2a5.500 5.500 0 018 8z" fill="#e53e3e"/><path d="M64 54l-10-10a5.500 5.500 0 018-8l2 2 2-2a5.500 5.500 0 018 8z" fill="#e53e3e"/><path d="M30 66q20 20 40 0" stroke="${CM_NAVY}" stroke-width="4.500" fill="none" stroke-linecap="round"/>`,
  relief: `<path d="M24 48q12 9 24 0M52 48q12 9 24 0" stroke="${CM_NAVY}" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M34 68q16 12 32 0" stroke="${CM_NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M82 20q9 13 0 19-9-6 0-19z" fill="#5bb8f5" stroke="${CM_NAVY}" stroke-width="2.500"/>`,
  happy: `<circle cx="36" cy="46" r="5" fill="${CM_NAVY}"/><circle cx="64" cy="46" r="5" fill="${CM_NAVY}"/><circle cx="22" cy="62" r="6" fill="#ff9d8a" opacity=".75"/><circle cx="78" cy="62" r="6" fill="#ff9d8a" opacity=".75"/><path d="M28 62q22 28 44 0z" fill="#7a2d2d" stroke="${CM_NAVY}" stroke-width="3.500" stroke-linejoin="round"/>`,
  cool: `<rect x="18" y="36" width="28" height="18" rx="6" fill="#111"/><rect x="54" y="36" width="28" height="18" rx="6" fill="#111"/><path d="M46 42h8" stroke="#111" stroke-width="3.500"/><path d="M32 68q18 16 36 0" stroke="${CM_NAVY}" stroke-width="4.500" fill="none" stroke-linecap="round"/>`
};
const CM_REACTS = {
  shock: 'हैरानी', think: 'सोच में', worry: 'घबराहट', laugh: 'हँसी', love: 'पसंद', relief: 'राहत', happy: 'खुशी', cool: 'कूल',
  brick: 'ईंट', home: 'घर', ruler: 'नक्शा/स्केल', laptop: 'लैपटॉप', rupee: 'रुपया', thumbs: 'शाबाश', map: 'मैप', folder: 'फाइल', doc: 'कागज़',
  search: 'खोज', bolt: 'बिजली', sun: 'सूरज', battery: 'बैटरी', plug: 'प्लग', phone: 'मोबाइल', check: 'सही का निशान', calc: 'कैलकुलेटर',
  wheat: 'खेत', bulb: 'बल्ब', refresh: 'नेट मीटर'
};
function cmReact(key, size = 124) {
  const isFace = CM_FACES[key];
  const inner = isFace
    ? `<circle cx="50" cy="50" r="44" fill="#ffd54a" stroke="${CM_NAVY}" stroke-width="4"/>${CM_FACES[key]}`
    : `<circle cx="50" cy="50" r="44" fill="#fff" stroke="#c8861d" stroke-width="5"/><g transform="translate(25 25) scale(2.083)" fill="none" stroke="${CM_NAVY}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${CM_ICONS[key] || CM_ICONS.check}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">${inner}</svg>`;
}
