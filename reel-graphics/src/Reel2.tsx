import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {F_CALLI, F_CORM_I, F_DISPLAY, F_ECZAR, F_HAND, F_INSTR, SERIF_HI, loadFonts} from './fonts';
import {Beat, Line, SunIntro} from './SunIntro';
import {INFO} from './theme';

loadFonts();

/*
 * Reel 2 (IMG_2423) — full graphics layer, same language as the sun opener:
 * text only (no boxes/pills/bands/chips), every word on a music hit, a different face per beat.
 * Music hits after the opener (frames): 263 273 283 293 | 383 393 403 420 433 | 463 473 483 493 |
 * 523 550 570 583 616 | 652 | 683.  Footage cuts: 244 rooftop, 316 tower, 366 drone, 458 hospital,
 * 521 flash cuts, 620 sunset, 669 black (+2.5s held black for the end card).
 */

const CREAM = '#f7ead6';
const INK = '#1d1713';
const AMBER = '#ffb54d';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const expoOut = Easing.bezier(0.16, 1, 0.3, 1);
const p2in = Easing.bezier(0.32, 0, 0.67, 0);

// legibility over real footage: soft dark falloff for cream type, soft light falloff for ink type
const ON_DARK = '0 3px 18px rgba(0,0,0,.6), 0 0 46px rgba(0,0,0,.35)';
const ON_LIGHT = '0 0 22px rgba(255,248,236,.85), 0 0 50px rgba(255,248,236,.5)';

/* quiet brand signature while the footage plays */
const Signature: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 14], [0, 1], {...clamp, easing: expoOut}) * interpolate(f, [len - 8, len], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 60, top: 120, opacity: k * 0.92, translate: `${(1 - k) * -20}px 0`,
      fontFamily: F_INSTR, fontSize: 64, color: CREAM, textShadow: ON_DARK, lineHeight: 1}}>
      Keshari<span style={{fontFamily: F_CORM_I, fontSize: 30, color: AMBER, marginLeft: 12}}>eco solar</span>
    </div>
  );
};

/* flash-cut words: one face per word, scale punch on each hit */
const FLASH: [number, string, string][] = [[523, 'मज़बूत', F_DISPLAY], [550, 'सुरक्षित', F_CALLI], [570, 'टिकाऊ', F_HAND], [583, 'भरोसेमंद', F_ECZAR]];
const FlashWords: React.FC<{end: number}> = ({end}) => {
  const f = useCurrentFrame() + 521;
  const idx = FLASH.reduce((a, [t], i) => (f >= t ? i : a), -1);
  if (idx < 0) return null;
  const [t0, word, font] = FLASH[idx];
  const k = interpolate(f, [t0, t0 + 7], [0, 1], {...clamp, easing: expoOut});
  const ex = interpolate(f, [end, end + 6], [0, 1], {...clamp, easing: p2in});
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - ex}}>
      <div style={{fontFamily: font, fontSize: 210, lineHeight: 1.3, color: idx === 3 ? AMBER : CREAM, scale: `${1.45 - 0.45 * k}`,
        filter: `blur(${(1 - k) * 14 + ex * 20}px)`, opacity: Math.min(1, k * 1.8), textShadow: ON_DARK}}>{word}</div>
    </AbsoluteFill>
  );
};

/* end card: back to the warm dark canvas, the sun rises again */
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const bg = interpolate(f, [0, 12], [0, 1], clamp);
  const sun = interpolate(f, [0, 60], [0, 1], {...clamp, easing: expoOut});
  const rise = (at: number) => {
    const k = interpolate(f, [at, at + 16], [0, 1], {...clamp, easing: expoOut});
    return {opacity: k, translate: `0 ${(1 - k) * 40}px`, filter: `blur(${(1 - k) * 10}px)`};
  };
  const num = (n: string, at: number) => (
    <div style={{...rise(at), fontFamily: F_INSTR, fontSize: 120, color: CREAM, lineHeight: 1.1, letterSpacing: '0.02em',
      textShadow: '0 0 30px rgba(255,180,90,.3)'}}>{n.slice(0, 5)}&thinsp;{n.slice(5)}</div>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e0a10 0%, #160d0c 55%, #2a1307 100%)', opacity: bg}} />
      <svg width={1080} height={1840} style={{position: 'absolute', opacity: bg}}>
        <defs>
          <radialGradient id="endSky" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff9a3c" stopOpacity="0.5" />
            <stop offset="1" stopColor="#c8501c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="endCore" cx="46%" cy="40%" r="62%">
            <stop offset="0" stopColor="#fff1c9" />
            <stop offset="0.55" stopColor="#ffb547" />
            <stop offset="1" stopColor="#f0702a" />
          </radialGradient>
        </defs>
        <ellipse cx={540} cy={1840 - 120 * sun} rx={900} ry={620} fill="url(#endSky)" />
        <circle cx={540} cy={1960 - 260 * sun} r={170} fill="url(#endCore)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, transparent 40%, #07050a 100%)', opacity: 0.85 * bg}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 250, textAlign: 'center'}}>
        <div style={{...rise(6), fontFamily: F_INSTR, fontSize: 220, color: CREAM, lineHeight: 1,
          textShadow: '0 0 40px rgba(255,190,110,.45), 0 0 110px rgba(255,140,50,.25)'}}>Keshari</div>
        <div style={{...rise(12), fontFamily: F_CORM_I, fontSize: 66, color: AMBER, marginTop: 8}}>Eco Solar &amp; Architect</div>
        <div style={{...rise(18), fontFamily: F_CORM_I, fontSize: 38, color: '#d9c7ae', marginTop: 18}}>Save Energy · Save Money · Save Nature</div>
        <div style={{...rise(30), fontFamily: SERIF_HI, fontSize: 60, color: CREAM, marginTop: 110, lineHeight: 1.4}}>फ्री साइट सर्वे के लिए कॉल करें</div>
        <div style={{marginTop: 30}}>
          {num(INFO.phone1, 38)}
          {num(INFO.phone2, 44)}
        </div>
        <div style={{...rise(56), fontFamily: F_ECZAR, fontSize: 44, color: CREAM, marginTop: 70, lineHeight: 1.4}}>{INFO.founder}</div>
        <div style={{...rise(60), fontFamily: SERIF_HI, fontSize: 34, color: '#cdb9a0', lineHeight: 1.5}}>{INFO.place}</div>
        <div style={{...rise(66), fontFamily: F_CORM_I, fontSize: 38, color: AMBER, marginTop: 26}}>{INFO.partner}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Reel2: React.FC = () => (
  <AbsoluteFill>
    {/* 0–244 · dropping-sun opener, fully covers the phone shots */}
    <Sequence from={0} durationInFrames={256}><SunIntro leaveAt={244} /></Sequence>

    {/* brand signature through the footage */}
    <Sequence from={252} durationInFrames={414}><Signature len={414} /></Sequence>

    {/* 244–316 · rooftop, over the dark panel rows → cream type */}
    <Sequence from={0} durationInFrames={320}>
      <Beat from={263} out={304} top={300}>
        <Line font={F_CALLI} size={70} glow={ON_DARK} words={[{t: 'हमारा', at: 263}, {t: 'प्रोजेक्ट', at: 268}]} />
        <Line font={F_DISPLAY} size={150} glow={ON_DARK} words={[{t: 'रूफटॉप', at: 273}, {t: 'सोलर', at: 283}]} />
      </Beat>
    </Sequence>

    {/* 366–458 · drone over the panel rows → cream type, lower half */}
    <Sequence from={0} durationInFrames={460}>
      <Beat from={383} out={444} top={1230}>
        <Line font={F_ECZAR} size={100} glow={ON_DARK} words={[{t: 'हर', at: 383}, {t: 'पैनल,', at: 393}]} />
        <Line font={F_ECZAR} size={140} color={AMBER} glow={ON_DARK} words={[{t: 'पूरी', at: 403}, {t: 'ताक़त', at: 420}, {t: 'से।', at: 433}]} />
      </Beat>
    </Sequence>

    {/* 458–521 · the hospital */}
    <Sequence from={0} durationInFrames={522}>
      <Beat from={463} out={508} top={290}>
        <Line font={F_HAND} size={66} glow={ON_DARK} words={[{t: 'भरोसा', at: 463}, {t: 'जिन्होंने', at: 468}, {t: 'किया', at: 473}]} />
        <Line font={F_ECZAR} size={92} glow={ON_DARK} words={[{t: 'श्री', at: 480}, {t: 'बलदेव', at: 483}, {t: 'मेमोरियल', at: 488}]} />
        <Line font={F_ECZAR} size={92} glow={ON_DARK} words={[{t: 'हॉस्पिटल', at: 493}]} />
      </Beat>
    </Sequence>

    {/* 521–619 · flash cuts */}
    <Sequence from={521} durationInFrames={98}><FlashWords end={612} /></Sequence>

    {/* 620–669 · sunset handshake */}
    <Sequence from={0} durationInFrames={672}>
      <Beat from={620} out={660} top={1280}>
        <Line font={SERIF_HI} size={100} glow={ON_DARK} words={[{t: 'धूप', at: 622}, {t: 'आपकी,', at: 630}]} />
        <Line font={SERIF_HI} size={124} color={AMBER} glow={ON_DARK} words={[{t: 'बिजली', at: 652}, {t: 'आपकी।', at: 656}]} />
      </Beat>
    </Sequence>

    {/* 669–792 · end card */}
    <Sequence from={669} durationInFrames={123}><EndCard /></Sequence>
  </AbsoluteFill>
);
