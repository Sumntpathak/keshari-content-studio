import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {F_CALLI, F_CORM_I, F_DISPLAY, F_ECZAR, F_HAND, F_INSTR, loadFonts} from './fonts';

loadFonts();

/*
 * Reel 2 opener — "dropping sun", cut like a lyric video to the footage's own music.
 * Built on Nate Herk's motion laws (herk-edit-kit / MOTION_PHILOSOPHY.md):
 *  - one idea per beat, ~1–1.5s each, every word lands on a music hit
 *  - a different typeface every beat
 *  - word-reveal carrier: first word slides in with momentum, tail words decay
 *  - cut-the-curve vertical whip with blur between beats
 *  - light is the brand: dark warm canvas, the sun is the only light, grain + breathing vignette
 *  - hold the hero (wordmark) to the cut
 * Music hits (frames @30fps) measured from IMG_2423 audio: 81 90 100 118 123 130 140 173 183 194 200 223(drop) 243(cut)
 */

const CREAM = '#f7ead6';
const AMBER = '#ffb54d';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const expoOut = Easing.bezier(0.16, 1, 0.3, 1);
const p2out = Easing.bezier(0.33, 1, 0.68, 1);
const p2in = Easing.bezier(0.32, 0, 0.67, 0);

/* ---------- light: canvas, sun, grain, vignette ---------- */
const Canvas: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = spring({frame: frame - 4, fps, config: {damping: 13, mass: 1, stiffness: 80}});   // small sun falls in
  const open = spring({frame: frame - 81, fps, config: {damping: 200}, durationInFrames: 22});     // opens on the first hit
  const pulse = interpolate(frame, [223, 226, 250], [0, 1, 0], clamp);                            // the drop
  const sink = interpolate(frame, [81, 250], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const y = -80 + (1080 + 80) * drop + 430 * sink;
  const r = 22 + (150 - 22) * open + 14 * pulse;
  const glow = 0.25 + 0.75 * open;
  const breath = 0.82 + 0.1 * Math.sin(frame / 22);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #0e0a10 0%, #160d0c 48%, #2a1307 100%)'}} />
      <svg width={1080} height={1840} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="sky" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff9a3c" stopOpacity="0.5" />
            <stop offset="0.45" stopColor="#c8501c" stopOpacity="0.14" />
            <stop offset="1" stopColor="#c8501c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="core" cx="46%" cy="40%" r="62%">
            <stop offset="0" stopColor="#fff1c9" />
            <stop offset="0.55" stopColor="#ffb547" />
            <stop offset="1" stopColor="#f0702a" />
          </radialGradient>
        </defs>
        <ellipse cx={540} cy={y} rx={r * 6.5} ry={r * 5} fill="url(#sky)" opacity={glow * (1 + pulse * 0.5)} />
        <circle cx={540} cy={y} r={r} fill="url(#core)" />
      </svg>
      {/* grain: one texture for the whole piece */}
      <svg width={1080} height={1840} style={{position: 'absolute', opacity: 0.09, mixBlendMode: 'overlay'}}>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12} /></filter>
        <rect width={1080} height={1840} filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 35%, #07050a 100%)', opacity: breath}} />
    </AbsoluteFill>
  );
};

/* ---------- type: carrier word reveal + cut-the-curve whip ---------- */
export type W = {t: string; at: number};
const TAIL = [360, 120, 60, 25, 12];

export const Line: React.FC<{words: W[]; font: string; size: number; color?: string; glow?: string}> = ({words, font, size, color = CREAM, glow}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.26em', fontFamily: font, fontSize: size, lineHeight: 1.32, color,
      textShadow: glow ?? '0 0 24px rgba(255,190,110,.35), 0 0 60px rgba(255,150,60,.18)'}}>
      {words.map((w, i) => {
        const carrier = i === 0;
        const k = interpolate(frame, [w.at, w.at + (carrier ? 10 : 7)], [0, 1], {...clamp, easing: carrier ? expoOut : p2out});
        const off = TAIL[Math.min(i, TAIL.length - 1)];
        return (
          <span key={i} style={{display: 'inline-block', opacity: Math.min(1, k * 1.6), translate: carrier ? `${(1 - k) * -off}px 0` : `0 ${(1 - k) * off}px`,
            filter: `blur(${(1 - k) * 12}px)`}}>{w.t}</span>
        );
      })}
    </div>
  );
};

/** A beat enters from below with blur and leaves upward with blur — same direction, velocity matched at the cut. */
export const Beat: React.FC<{from: number; out: number; top: number; children: React.ReactNode}> = ({from, out, top, children}) => {
  const frame = useCurrentFrame();
  if (frame < from - 1 || frame > out + 11) return null;
  const inK = interpolate(frame, [from, from + 26], [0, 1], {...clamp, easing: p2out});
  const exK = interpolate(frame, [out, out + 10], [0, 1], {...clamp, easing: p2in});
  return (
    <AbsoluteFill style={{top, translate: `0 ${(1 - inK) * 150 - exK * 150}px`, filter: `blur(${(1 - inK) * 18 + exK * 30}px)`, opacity: 1 - exK}}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- hero: wordmark dollies in, blooms on the drop ---------- */
const Hero: React.FC<{from: number; drop: number; out: number}> = ({from, drop, out}) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const k = interpolate(frame, [from, from + 22], [0, 1], {...clamp, easing: expoOut});
  const bloom = interpolate(frame, [drop, drop + 3, drop + 24], [0, 1, 0.25], clamp);
  const sub = interpolate(frame, [drop, drop + 12], [0, 1], {...clamp, easing: p2out});
  const exK = interpolate(frame, [out, out + 10], [0, 1], {...clamp, easing: p2in});
  return (
    <AbsoluteFill style={{top: 600, alignItems: 'center', translate: `0 ${-exK * 150}px`, filter: `blur(${exK * 30}px)`, opacity: 1 - exK}}>
      <div style={{fontFamily: F_INSTR, fontSize: 250, lineHeight: 1, color: CREAM, scale: `${1.7 - 0.7 * k}`, opacity: k, filter: `blur(${(1 - k) * 16}px)`,
        letterSpacing: `${-0.01 + (1 - k) * 0.12}em`,
        textShadow: `0 0 ${30 + 50 * bloom}px rgba(255,190,110,${0.35 + 0.5 * bloom}), 0 0 ${90 + 80 * bloom}px rgba(255,140,50,${0.2 + 0.35 * bloom})`}}>Keshari</div>
      <div style={{fontFamily: F_CORM_I, fontSize: 70, color: AMBER, marginTop: 10, opacity: sub, translate: `0 ${(1 - sub) * 30}px`, filter: `blur(${(1 - sub) * 8}px)`,
        letterSpacing: '0.02em'}}>Eco Solar &amp; Architect</div>
    </AbsoluteFill>
  );
};

export const SunIntro: React.FC<{leaveAt?: number}> = ({leaveAt = 9999}) => {
  const frame = useCurrentFrame();
  const ex = interpolate(frame, [leaveAt, leaveAt + 10], [0, 1], {...clamp, easing: p2in});
  return (
  <AbsoluteFill style={{opacity: 1 - ex, translate: `0 ${-ex * 150}px`, filter: ex > 0 ? `blur(${ex * 30}px)` : undefined}}>
    <Canvas />
    {/* 1 · whisper before the music starts */}
    <Beat from={18} out={72} top={600}>
      <Line font={F_CALLI} size={124} words={[{t: 'हर', at: 18}, {t: 'सुबह…', at: 30}]} />
    </Beat>
    {/* 2 · one word per hit */}
    <Beat from={81} out={110} top={560}>
      <Line font={F_DISPLAY} size={168} words={[{t: 'सूरज', at: 81}, {t: 'आता', at: 90}, {t: 'है', at: 100}]} />
    </Beat>
    {/* 3 · the hook, warm handwriting, big on the strongest hit */}
    <Beat from={118} out={162} top={520}>
      <Line font={F_HAND} size={110} words={[{t: 'बिना', at: 118}, {t: 'किसी', at: 123}]} />
      <Line font={F_HAND} size={200} color={AMBER} glow="0 0 30px rgba(255,170,70,.45), 0 0 80px rgba(255,120,40,.25)" words={[{t: 'बिल', at: 130}, {t: 'के।', at: 140}]} />
    </Beat>
    {/* 4 · the turn */}
    <Beat from={170} out={196} top={560}>
      <Line font={F_ECZAR} size={96} words={[{t: 'अब', at: 170}, {t: 'इसे', at: 175}]} />
      <Line font={F_ECZAR} size={124} words={[{t: 'अपनी', at: 183}, {t: 'छत', at: 189}, {t: 'पर', at: 194}]} />
    </Beat>
    {/* 5 · hero, held to the cut */}
    <Hero from={200} drop={223} out={244} />
  </AbsoluteFill>
  );
};
