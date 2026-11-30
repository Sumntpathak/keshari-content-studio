import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {KeshariLogo} from './Logo';
import {BODY, BRAND, HEAD, loadFonts} from './fonts';
import {C, INFO, RAINBOW} from './theme';

loadFonts();

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.bezier(0.22, 1, 0.36, 1);
const io = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (f: number, a: number, b: number, from = 0, to = 1, e = out) => interpolate(f, [a, b], [from, to], {...clamp, easing: e});
const shadow = '0 6px 28px rgba(0,0,0,.28)';

/* ---------- small building blocks ---------- */
const Rainbow: React.FC<{w: number; h?: number; k?: number}> = ({w, h = 10, k = 1}) => (
  <div style={{display: 'flex', width: w * k, height: h, borderRadius: h, overflow: 'hidden'}}>
    {RAINBOW.map((c) => <div key={c} style={{flex: 1, background: c}} />)}
  </div>
);

/** Line that rises out of a mask */
const Rise: React.FC<{f: number; at: number; children: React.ReactNode; dur?: number; exitAt?: number}> = ({f, at, children, dur = 14, exitAt}) => {
  const k = lerp(f, at, at + dur);
  const x = exitAt === undefined ? 0 : lerp(f, exitAt, exitAt + 10, 0, 1, io);
  return (
    <div style={{overflow: 'hidden', paddingBottom: 6}}>
      <div style={{transform: `translateY(${(1 - k) * 110}%) translateX(${-x * 120}%)`, opacity: k}}>{children}</div>
    </div>
  );
};

const Pill: React.FC<{bg: string; color: string; size: number; children: React.ReactNode}> = ({bg, color, size, children}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: bg, color, fontFamily: BODY, fontWeight: 800,
    fontSize: size, lineHeight: 1.35, padding: `${size * 0.32}px ${size * 0.8}px`, borderRadius: 999}}>{children}</div>
);

/* ---------- 1. Logo build + move into corner bug (0 – 540) ---------- */
const LogoTrack: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f, fps, config: {damping: 16, mass: 0.7}});
  const move = lerp(f, 44, 62, 0, 1, io);
  const chipW = 760, chipH = 556;
  const big = {x: (1080 - chipW) / 2, y: 520, s: 0.82 + 0.18 * pop};
  const bug = {x: 44, y: 150, s: 240 / chipW};
  const x = big.x + (bug.x - big.x) * move;
  const y = big.y + (bug.y - big.y) * move;
  const s = big.s + (bug.s - big.s) * move;
  const fadeOut = lerp(f, 532, 542, 1, 0);
  const glow = lerp(f, 0, 14) * lerp(f, 40, 56, 1, 0);
  const rot = f * 0.6;
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      {/* light burst behind the logo during the reveal */}
      <svg width={1080} height={1840} style={{position: 'absolute', opacity: glow}}>
        <defs>
          <radialGradient id="g" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffcf5a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffcf5a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={540} cy={800} r={620} fill="url(#g)" />
        <g transform={`rotate(${rot} 540 800)`}>
          {Array.from({length: 24}, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <line key={i} x1={540 + Math.cos(a) * 420} y1={800 + Math.sin(a) * 420} x2={540 + Math.cos(a) * 760} y2={800 + Math.sin(a) * 760}
              stroke="#ffd36b" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" />;
          })}
        </g>
      </svg>
      <div style={{position: 'absolute', left: x, top: y, width: chipW, height: chipH, transformOrigin: '0 0', transform: `scale(${s})`,
        opacity: lerp(f, 0, 8), background: '#fff', borderRadius: 56, boxShadow: '0 30px 80px rgba(0,0,0,.35)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <KeshariLogo f={f} width={640} />
      </div>
      {/* rainbow under the chip during the reveal */}
      <div style={{position: 'absolute', left: 240, top: big.y + chipH + 40, opacity: 1 - move}}>
        <Rainbow w={600} h={12} k={lerp(f, 24, 42)} />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. Project tag over the hospital shot (48 – 126) ---------- */
const ProjectTag: React.FC = () => {
  const f = useCurrentFrame();
  const ex = 64;
  return (
    <AbsoluteFill style={{left: 64, top: 470, right: 64}}>
      <Rise f={f} at={0} exitAt={ex}><Pill bg={C.amber} color={C.navy} size={32}>साइट विज़िट • हमारा प्रोजेक्ट</Pill></Rise>
      <div style={{height: 18}} />
      <Rise f={f} at={5} exitAt={ex + 2}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 108, lineHeight: 1.15, color: C.navy}}>रूफटॉप सोलर</div>
      </Rise>
      <Rise f={f} at={9} exitAt={ex + 3}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 108, lineHeight: 1.15, color: C.navy}}>इंस्टॉलेशन</div>
      </Rise>
      <div style={{height: 22}} />
      <Rise f={f} at={14} exitAt={ex + 4}>
        <div style={{display: 'inline-block', background: C.navy, color: '#fff', fontFamily: BODY, fontWeight: 700, fontSize: 46,
          lineHeight: 1.45, padding: '14px 30px', borderRadius: 20}}>श्री बलदेव मेमोरियल हॉस्पिटल</div>
      </Rise>
    </AbsoluteFill>
  );
};

/* ---------- 3. Statement on the fade to black (128 – 174) ---------- */
const DarkStatement: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 0, 16);
  const ex = lerp(f, 28, 34, 1, 0);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: ex}}>
      <div style={{textAlign: 'center', transform: `scale(${1.12 - 0.12 * k})`, opacity: k}}>
        <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 104, color: '#fff', lineHeight: 1.2}}>छत पर अपना</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 196, color: C.amber, lineHeight: 1.1}}>बिजलीघर</div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}><Rainbow w={420} h={10} k={lerp(f, 8, 26)} /></div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. Words slammed on the flash cuts (174 – 213) ---------- */
const FLASH = [[0, 'मज़बूत'], [9, 'सुरक्षित'], [20, 'टिकाऊ'], [31, 'भरोसेमंद']] as const;
const FlashWords: React.FC = () => {
  const f = useCurrentFrame();
  const idx = FLASH.reduce((a, [t], i) => (f >= t ? i : a), 0);
  const [t0, word] = FLASH[idx];
  const k = lerp(f - t0, 0, 5);
  const end = lerp(f, 36, 40, 1, 0);
  return (
    <AbsoluteFill style={{justifyContent: 'center', opacity: end}}>
      <div style={{height: 250, background: C.amber, transform: `translateX(${(1 - k) * (idx % 2 ? 100 : -100)}%) skewY(-4deg)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 170, color: C.navy, lineHeight: 1.1, transform: `scale(${1.25 - 0.25 * k})`}}>{word}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 5. Callouts on the structure shots ---------- */
const Callout: React.FC<{dot: [number, number]; elbow: [number, number]; box: {x: number; y: number}; title: string; sub: string; len: number}> = ({dot, elbow, box, title, sub, len}) => {
  const f = useCurrentFrame();
  const ring = (f % 30) / 30;
  const draw = lerp(f, 4, 18);
  const ex = lerp(f, len - 9, len, 1, 0);
  const path = `M${dot[0]} ${dot[1]} L${elbow[0]} ${elbow[1]} L${box.x + 20} ${elbow[1]}`;
  return (
    <AbsoluteFill style={{opacity: ex}}>
      <svg width={1080} height={1840} style={{position: 'absolute'}}>
        <circle cx={dot[0]} cy={dot[1]} r={14 + ring * 40} fill="none" stroke={C.amber} strokeWidth={5} opacity={(1 - ring) * lerp(f, 0, 6)} />
        <circle cx={dot[0]} cy={dot[1]} r={14 * lerp(f, 0, 6)} fill={C.amber} />
        <path d={path} fill="none" stroke={C.amber} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - draw)} />
      </svg>
      <div style={{position: 'absolute', left: box.x, top: box.y, maxWidth: 820}}>
        <Rise f={f} at={14}>
          <div style={{display: 'inline-block', background: C.navy, borderRadius: 24, padding: '22px 34px 24px', boxShadow: shadow}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 70, color: C.amber, lineHeight: 1.2}}>{title}</div>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 38, color: '#fff', lineHeight: 1.5, marginTop: 6}}>{sub}</div>
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 6. Kinetic line on the sunset (318 – 429) ---------- */
const SunsetLine: React.FC = () => {
  const f = useCurrentFrame();
  const l1 = ['धूप', 'आपकी', 'छत', 'पर,'];
  const l2 = ['बिजली', 'आपके', 'घर', 'में।'];
  const ex = lerp(f, 100, 111, 1, 0);
  const word = (w: string, i: number, color: string, size: number) => {
    const k = lerp(f, i * 4, i * 4 + 12);
    return <span key={w + i} style={{display: 'inline-block', marginRight: 20, opacity: k, transform: `translateY(${(1 - k) * 40}px)`, color, fontSize: size}}>{w}</span>;
  };
  const band = (bg: string, at: number, kids: React.ReactNode) => {
    const k = lerp(f, at, at + 12);
    return <div style={{display: 'inline-block', background: bg, borderRadius: 22, padding: '6px 26px 12px 30px', clipPath: `inset(0 ${(1 - k) * 100}% 0 0 round 22px)`}}>{kids}</div>;
  };
  return (
    <AbsoluteFill style={{opacity: ex}}>
      <div style={{position: 'absolute', left: 64, top: 1250, fontFamily: HEAD, fontWeight: 700, lineHeight: 1.18}}>
        <div>{band(C.navy, 0, l1.map((w, i) => word(w, i, '#fff', 90)))}</div>
        <div style={{marginTop: 14}}>{band(C.amber, 14, l2.map((w, i) => word(w, i + 4, C.navy, 104)))}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 7. Subsidy counter on the sky (432 – 540) ---------- */
const Subsidy: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(lerp(f, 8, 40, 0, 78000, Easing.out(Easing.cubic)) / 100) * 100;
  const ex = 96;
  return (
    <AbsoluteFill style={{left: 64, top: 380, right: 64}}>
      <Rise f={f} at={0} exitAt={ex}><Pill bg={C.navy} color="#fff" size={34}>PM सूर्य घर मुफ्त बिजली योजना</Pill></Rise>
      <Rise f={f} at={6} exitAt={ex + 2}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 220, color: C.navy, lineHeight: 1.05, marginTop: 12}}>₹{n.toLocaleString('en-IN')}</div>
      </Rise>
      <Rise f={f} at={12} exitAt={ex + 3}>
        <div style={{display: 'inline-block', background: C.amber, borderRadius: 20, padding: '4px 28px 10px', fontFamily: HEAD, fontWeight: 700, fontSize: 84, color: C.navy, lineHeight: 1.2}}>तक सरकारी सब्सिडी</div>
      </Rise>
      <div style={{height: 12}} />
      <Rise f={f} at={18} exitAt={ex + 4}>
        <Pill bg={C.navy} color="#fff" size={32}>3 kW व उससे ऊपर • सीधे बैंक खाते में (DBT)</Pill>
      </Rise>
    </AbsoluteFill>
  );
};

/* ---------- 8. End card (540 – 627) ---------- */
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bg = lerp(f, 0, 14, 0, 0.86) + lerp(f, 56, 66, 0, 0.14);
  const pop = spring({frame: f - 4, fps, config: {damping: 15, mass: 0.8}});
  const row = (i: number) => ({opacity: lerp(f, 10 + i * 4, 22 + i * 4), transform: `translateY(${(1 - lerp(f, 10 + i * 4, 22 + i * 4)) * 40}px)`});
  const phone = (n: string, label: string, color: string, i: number) => (
    <div style={{...row(i), display: 'flex', alignItems: 'center', gap: 24}}>
      <div style={{width: 84, height: 84, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          {label === 'call'
            ? <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />
            : <><path d="M21 12a8 8 0 01-11.7 7L4 20l1.2-4.5A8 8 0 1121 12z" /><path d="M9 9c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 01-1.8-1.8l.8-1z" /></>}
        </svg>
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 104, color: '#fff', lineHeight: 1, letterSpacing: 2}}>{n}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.navy} 0%, #0e2848 100%)`, opacity: bg}} />
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 220}}>
        <div style={{background: '#fff', borderRadius: 48, padding: '30px 50px', transform: `scale(${0.85 + 0.15 * pop})`, opacity: Math.min(1, pop * 1.4), boxShadow: '0 30px 80px rgba(0,0,0,.35)'}}>
          <KeshariLogo width={560} />
        </div>
        <div style={{marginTop: 34, ...row(0)}}><Rainbow w={560} h={10} /></div>
        <div style={{...row(1), marginTop: 30, fontFamily: BRAND, fontWeight: 800, fontSize: 40, color: '#fff', letterSpacing: 3, textAlign: 'center'}}>{INFO.brand}</div>
        <div style={{...row(2), marginTop: 12, fontFamily: BRAND, fontWeight: 700, fontSize: 32, color: C.amber, letterSpacing: 1}}>{INFO.tagline}</div>
        <div style={{...row(3), marginTop: 46, fontFamily: BODY, fontWeight: 700, fontSize: 44, color: '#fff', lineHeight: 1.45}}>फ्री साइट सर्वे के लिए अभी कॉल करें</div>
        <div style={{marginTop: 30, display: 'flex', flexDirection: 'column', gap: 24}}>
          {phone(INFO.phone1, 'call', C.gold, 4)}
          {phone(INFO.phone2, 'wa', '#16a34a', 5)}
        </div>
        <div style={{...row(6), marginTop: 50, display: 'flex', alignItems: 'center', gap: 24}}>
          <Img src={staticFile('founder.jpg')} style={{width: 104, height: 104, borderRadius: '50%', objectFit: 'cover'}} />
          <div>
            <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 40, color: '#fff', lineHeight: 1.35}}>{INFO.founder}</div>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 28, color: '#cbd5e1', lineHeight: 1.45}}>{INFO.place}</div>
          </div>
        </div>
        <div style={{...row(7), marginTop: 30, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{background: '#fff', borderRadius: 16, padding: '10px 18px'}}><Img src={staticFile('wlogo.png')} style={{height: 52, display: 'block'}} /></div>
          <div style={{fontFamily: BRAND, fontWeight: 700, fontSize: 28, color: '#fff', letterSpacing: 1}}>{INFO.partner}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- master timeline (frames @30fps, synced to the reel's cuts) ---------- */
export const ReelGraphics: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={542}><LogoTrack /></Sequence>
    <Sequence from={48} durationInFrames={78}><ProjectTag /></Sequence>
    <Sequence from={140} durationInFrames={34}><DarkStatement /></Sequence>
    <Sequence from={174} durationInFrames={40}><FlashWords /></Sequence>
    <Sequence from={210} durationInFrames={50}>
      <Callout dot={[560, 470]} elbow={[560, 1150]} box={{x: 64, y: 1160}} title="हाई-एफिशिएंसी पैनल" sub="हर किरण से ज़्यादा बिजली" len={50} />
    </Sequence>
    <Sequence from={260} durationInFrames={52}>
      <Callout dot={[800, 1400]} elbow={[800, 1060]} box={{x: 64, y: 1070}} title="एलिवेटेड GI स्ट्रक्चर" sub="छत के नीचे की जगह भी काम की" len={52} />
    </Sequence>
    <Sequence from={318} durationInFrames={111}><SunsetLine /></Sequence>
    <Sequence from={432} durationInFrames={108}><Subsidy /></Sequence>
    <Sequence from={540} durationInFrames={87}><EndCard /></Sequence>
  </AbsoluteFill>
);

/* Preview: graphics only, on a neutral checkerboard so transparent areas are visible */
export const ReelPreview: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#8b93a1', backgroundImage:
    'linear-gradient(45deg,#9aa2b0 25%,transparent 25%),linear-gradient(-45deg,#9aa2b0 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#9aa2b0 75%),linear-gradient(-45deg,transparent 75%,#9aa2b0 75%)',
    backgroundSize: '60px 60px', backgroundPosition: '0 0,0 30px,30px -30px,-30px 0'}}>
    <ReelGraphics />
  </AbsoluteFill>
);
