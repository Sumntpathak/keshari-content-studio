import {continueRender, delayRender, staticFile} from 'remotion';

// Full (non-subset) font files from Fontsource, served from /public
const FACES: [string, string, number][] = [
  ['NSDev', 'noto-sans-devanagari-devanagari-600-normal.woff2', 600],
  ['NSDev', 'noto-sans-devanagari-devanagari-700-normal.woff2', 700],
  ['NSDev', 'noto-sans-devanagari-devanagari-800-normal.woff2', 800],
  ['NSLat', 'noto-sans-devanagari-latin-600-normal.woff2', 600],
  ['NSLat', 'noto-sans-devanagari-latin-700-normal.woff2', 700],
  ['NSLat', 'noto-sans-devanagari-latin-800-normal.woff2', 800],
  ['KhDev', 'khand-devanagari-600-normal.woff2', 600],
  ['KhDev', 'khand-devanagari-700-normal.woff2', 700],
  ['KhLat', 'khand-latin-600-normal.woff2', 600],
  ['KhLat', 'khand-latin-700-normal.woff2', 700],
  ['Mont', 'montserrat-latin-700-normal.woff2', 700],
  ['Mont', 'montserrat-latin-800-normal.woff2', 800],
  ['Mont', 'montserrat-latin-900-normal.woff2', 900],
  ['Fraun', 'fraunces-latin-400-normal.woff2', 400],
  ['Fraun', 'fraunces-latin-600-normal.woff2', 600],
  ['FraunI', 'fraunces-latin-400-italic.woff2', 400],
  ['TiroLat', 'tiro-devanagari-hindi-latin-400-normal.woff2', 400],
  ['Tiro', 'tiro-devanagari-hindi-devanagari-400-normal.woff2', 400],
  ['Amita', 'amita-devanagari-700-normal.woff2', 700],
  ['Rozha', 'rozha-one-devanagari-400-normal.woff2', 400],
  ['Kalam', 'kalam-devanagari-700-normal.woff2', 700],
  ['Eczar', 'eczar-devanagari-600-normal.woff2', 600],
  ['Instr', 'instrument-serif-latin-400-normal.woff2', 400],
  ['InstrI', 'instrument-serif-latin-400-italic.woff2', 400],
  ['CormI', 'cormorant-garamond-latin-500-italic.woff2', 500],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('Loading fonts');
  Promise.all(
    FACES.map(([family, file, weight]) => {
      const f = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, {weight: String(weight)});
      return f.load().then((ff) => document.fonts.add(ff));
    })
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};

// Latin glyphs first, Devanagari next
export const BODY = "NSLat, NSDev, sans-serif";
export const HEAD = "KhLat, KhDev, NSDev, sans-serif";
export const BRAND = "Mont, NSLat, sans-serif";
// Serif display faces for the "editorial" (Claude-ad style) scenes
export const SERIF = "Fraun, Tiro, serif";
export const SERIF_HI = "TiroLat, Tiro, serif";
export const SERIF_IT = "FraunI, Fraun, serif";
// Per-beat families (lyric-video style: every beat a different face)
export const F_CALLI = "Amita, serif";       // calligraphic, soft opener
export const F_DISPLAY = "Rozha, serif";     // heavy editorial serif
export const F_HAND = "Kalam, cursive";      // handwritten, warm
export const F_ECZAR = "Eczar, serif";       // sharp modern serif
export const F_INSTR = "Instr, serif";       // Instrument Serif wordmark
export const F_INSTR_I = "InstrI, serif";
export const F_CORM_I = "CormI, serif";      // Cormorant Garamond italic
