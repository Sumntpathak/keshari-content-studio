import React from 'react';
import {Easing, interpolate} from 'remotion';
import {C} from './theme';

/**
 * Vector rebuild of the Keshari Eco Solar & Architect logo (original raster: 600x420).
 * `f` = frames since the build started. f >= 44 renders the finished logo.
 */
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const p = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

const CX = 305, CY = 148; // sun centre (sits on the roof ridge)

export const KeshariLogo: React.FC<{f?: number; width: number}> = ({f = 999, width}) => {
  const rays = Array.from({length: 13}, (_, i) => {
    const a = Math.PI - (i * Math.PI) / 12; // 180° -> 0°
    const k = p(f, 2 + i * 0.9, 14 + i * 0.9);
    const r1 = 92, r2 = 92 + 40 * k;
    return (
      <line key={i} x1={CX + Math.cos(a) * r1} y1={CY - Math.sin(a) * r1} x2={CX + Math.cos(a) * r2} y2={CY - Math.sin(a) * r2}
        stroke={C.ray} strokeWidth={9} strokeLinecap="round" opacity={k} />
    );
  });
  const sunK = p(f, 4, 20);
  const treeK = p(f, 12, 26);
  const roofK = p(f, 8, 28);
  const winK = p(f, 22, 32);
  const roofLen = 900;

  // V-shaped panel array between the two roof slopes
  const panels: React.ReactNode[] = [];
  const rows = 4, cols = 5;
  for (let side = 0; side < 2; side++) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = p(f, 14 + (r + c) * 1.1 + side * 2, 22 + (r + c) * 1.1 + side * 2);
        // param along slope (c) and depth (r)
        const sx = side === 0 ? 192 : 418, ex = 305;
        const t0 = c / cols, t1 = (c + 1) / cols;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        const topY = (t: number) => lerp(150, 262, t);
        const x0 = lerp(sx, ex, t0), x1 = lerp(sx, ex, t1);
        const d = 12 + r * 13; // depth offset downward
        const off = side === 0 ? 1 : -1;
        const pts = [
          [x0 + off * r * 0, topY(t0) + r * 13], [x1, topY(t1) + r * 13],
          [x1, topY(t1) + r * 13 + 11], [x0, topY(t0) + r * 13 + 11],
        ];
        if (topY(t1) + r * 13 + 11 > 268) continue;
        panels.push(
          <polygon key={`${side}-${r}-${c}`} points={pts.map((q) => q.join(',')).join(' ')}
            fill={(r + c) % 2 ? C.panel : C.panel2} opacity={k} stroke="#ffffff" strokeWidth={1.6} />
        );
        void d;
      }
    }
  }

  return (
    <svg width={width} height={(width * 420) / 600} viewBox="0 0 600 420" style={{display: 'block', overflow: 'visible'}}>
      <defs>
        <clipPath id="sunclip"><rect x="0" y="0" width="600" height={CY + 6} /></clipPath>
        <linearGradient id="kesh" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={C.kesh1} />
          <stop offset="1" stopColor={C.kesh2} />
        </linearGradient>
      </defs>
      {rays}
      <g clipPath="url(#sunclip)">
        <circle cx={CX} cy={CY + (1 - sunK) * 90} r={74} fill={C.sun} />
      </g>
      {/* tree */}
      <g transform={`translate(${CX} ${CY + 6}) scale(${treeK}) translate(${-CX} ${-(CY + 6)})`} opacity={treeK}>
        <path d={`M${CX} ${CY + 6} L${CX} ${CY - 40} M${CX} ${CY - 18} L${CX - 16} ${CY - 34} M${CX} ${CY - 24} L${CX + 15} ${CY - 40}`}
          stroke={C.trunk} strokeWidth={6} strokeLinecap="round" fill="none" />
        {[[0, -62, 26], [-24, -50, 20], [24, -52, 20], [-14, -74, 18], [14, -76, 18], [-32, -36, 14], [32, -38, 14]].map(([dx, dy, r], i) => (
          <circle key={i} cx={CX + dx} cy={CY + dy} r={r} fill={i % 2 ? C.leaf2 : C.leaf} />
        ))}
      </g>
      {/* roof outline */}
      <path d="M96 262 L192 148 L305 262 L418 148 L512 262" fill="none" stroke={C.roof} strokeWidth={13}
        strokeLinejoin="round" strokeLinecap="round" strokeDasharray={roofLen} strokeDashoffset={roofLen * (1 - roofK)} />
      {panels}
      {/* windows */}
      {[[158, 204], [404, 204]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x + 26} ${y + 26}) scale(${winK}) translate(${-(x + 26)} ${-(y + 26)})`}>
          {[[0, 0], [28, 0], [0, 28], [28, 28]].map(([dx, dy], j) => (
            <rect key={j} x={x + dx} y={y + dy} width={24} height={24} rx={2} fill={C.win} />
          ))}
        </g>
      ))}
      {/* wordmark */}
      <g fontFamily="Mont, sans-serif">
        <clipPath id="wm"><rect x={60} y={250} width={490 * p(f, 22, 36)} height={100} /></clipPath>
        <text x={303} y={333 + (1 - p(f, 22, 34)) * 18} fontSize={80} fontWeight={900} fill="url(#kesh)" textAnchor="middle"
          textLength={470} lengthAdjust="spacingAndGlyphs" clipPath="url(#wm)">KESHARI</text>
        <text x={303} y={367} fontSize={25.5} fontWeight={800} fill={C.eco} textAnchor="middle" letterSpacing={3.2}
          opacity={p(f, 32, 40)}>ECO SOLAR &amp; ARCHITECT</text>
        <text x={303} y={398} fontSize={21} fontWeight={700} fill={C.tag} textAnchor="middle" letterSpacing={1.4}
          opacity={p(f, 35, 44)}>SAVE ENERGY | SAVE MONEY | SAVE NATURE</text>
      </g>
    </svg>
  );
};
