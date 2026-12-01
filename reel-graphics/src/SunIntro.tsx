import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND, SERIF_HI, loadFonts} from './fonts';

loadFonts();

/*
 * Opening of reel 2 — clean "dropping sun".
 * Plain warm canvas, no boxes, no borders, no footer. Only type and one sun:
 *   1. a small sun drops in from the top and settles
 *   2. it opens up into a full, glowing sun
 *   3. it sinks slowly for the rest of the opener while the canvas warms
 * Each text beat uses a different motion so nothing repeats.
 */

const INK = '#1f1a17';
const CLAY = '#c8561f';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const soft = Easing.bezier(0.16, 1, 0.3, 1);
const io = Easing.bezier(0.65, 0, 0.35, 1);

const Sun: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // 1. small drop with a gentle landing
  const drop = spring({frame, fps, config: {damping: 14, mass: 0.9, stiffness: 90}});
  // 2. opens into a full sun
  const open = spring({frame: frame - 0.9 * fps, fps, config: {damping: 200}, durationInFrames: 1.1 * fps});
  // 3. slow sink
  const sink = interpolate(frame, [1.8 * fps, 8.2 * fps], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const y = -120 + (430 + 120) * drop + 1000 * sink;
  const r = 34 + (150 - 34) * open;
  return (
    <svg width={1080} height={1840} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffc46b" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#ffb05a" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffb05a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunCore" cx="45%" cy="38%" r="65%">
          <stop offset="0" stopColor="#ffe3a1" />
          <stop offset="0.6" stopColor="#ffa93d" />
          <stop offset="1" stopColor="#ef7424" />
        </radialGradient>
      </defs>
      <circle cx={540} cy={y} r={r * 3.2} fill="url(#sunHalo)" opacity={open} />
      <circle cx={540} cy={y} r={r} fill="url(#sunCore)" />
    </svg>
  );
};

/** Beat 1 — words resolve out of a soft blur */
const BlurIn: React.FC<{words: string[]; at: number; out: number; size: number; color?: string}> = ({words, at, out, size, color = INK}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', justifyContent: 'center', columnGap: '0.3em', fontFamily: SERIF_HI, fontSize: size, lineHeight: 1.3, color}}>
      {words.map((w, i) => {
        const k = interpolate(frame, [at + i * 5, at + i * 5 + 16], [0, 1], {...clamp, easing: soft});
        const e = interpolate(frame, [out + i * 2, out + i * 2 + 10], [0, 1], {...clamp, easing: io});
        return (
          <span key={i} style={{display: 'inline-block', opacity: k * (1 - e), filter: `blur(${(1 - k) * 16 + e * 14}px)`, translate: `0 ${(1 - k) * 20}px`}}>{w}</span>
        );
      })}
    </div>
  );
};

/** Beat 2 — a line slides up out of an invisible mask */
const MaskUp: React.FC<{text: string; at: number; out: number; size: number; color: string}> = ({text, at, out, size, color}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 18], [0, 1], {...clamp, easing: soft});
  const e = interpolate(frame, [out, out + 12], [0, 1], {...clamp, easing: io});
  return (
    <div style={{overflow: 'hidden', paddingBottom: size * 0.12, textAlign: 'center'}}>
      <div style={{fontFamily: SERIF_HI, fontSize: size, lineHeight: 1.3, color, opacity: k > 0 && e < 1 ? 1 : 0,
        translate: `0 ${(1 - k) * 130 - e * 130}%`}}>{text}</div>
    </div>
  );
};

/** Beat 3 — wordmark that tracks in from wide letter-spacing */
const Wordmark: React.FC<{at: number}> = ({at}) => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [at, at + 30], [0, 1], {...clamp, easing: soft});
  const s = interpolate(frame, [at + 14, at + 34], [0, 1], {...clamp, easing: soft});
  return (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: BRAND, fontWeight: 800, fontSize: 118, color: INK, letterSpacing: `${0.02 + (1 - k) * 0.5}em`,
        opacity: k, filter: `blur(${(1 - k) * 10}px)`}}>KESHARI</div>
      <div style={{fontFamily: BRAND, fontWeight: 700, fontSize: 30, color: CLAY, letterSpacing: '0.38em', marginTop: 8, opacity: s,
        translate: `0 ${(1 - s) * 14}px`}}>ECO SOLAR &amp; ARCHITECT</div>
    </div>
  );
};

export const SunIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const warm = interpolate(frame, [1.8 * fps, 8 * fps], [0, 1], clamp);
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * warm)).join(',')})`;
  const top = mix([251, 247, 241], [250, 232, 212]);
  const bottom = mix([247, 236, 221], [244, 196, 150]);
  // leave on a clean fade into the footage
  const leave = interpolate(frame, [8.1 * fps, 8.55 * fps], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: leave}}>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`}} />
      <Sun />
      {/* beat 1: the question */}
      <AbsoluteFill style={{top: 900}}>
        <BlurIn words={['सोलर', 'लगवाना', 'है?']} at={1.2 * fps} out={3.4 * fps} size={128} />
      </AbsoluteFill>
      {/* beat 2: the promise, a different motion */}
      <AbsoluteFill style={{top: 200}}>
        <MaskUp text="छत पर धूप," at={3.8 * fps} out={5.6 * fps} size={104} color={INK} />
        <MaskUp text="घर में बिजली।" at={4.1 * fps} out={5.7 * fps} size={104} color={CLAY} />
      </AbsoluteFill>
      {/* beat 3: the name */}
      <AbsoluteFill style={{top: 560}}>
        <Wordmark at={6 * fps} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
