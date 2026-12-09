import '../fonts';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/baloo-2/700.css';
import '@fontsource/baloo-2/800.css';
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from '../components';
import {siWhatsapp} from 'simple-icons';

export const SHEARA_DURATION = 390; // 13 s, no ritmo da música (128 BPM)
const BEAT = (30 * 60) / 128; // 14,06 quadros por batida
const T = {s2: 70, s3: 197, s4: 281};

/* Identidade @parafusossheara: azul com grade clara, fonte arredondada, branco + amarelo. */
const B1 = '#2C62DA';
const B2 = '#1A3DA3';
const YE = '#F2EA4B';
const WH = '#FFFFFF';
const WA = '#25D366';
const BALOO = "'Baloo 2', sans-serif";
const INTER = "'Inter', sans-serif";
/* Área segura (Stories do Instagram + Status do WhatsApp): topo 270, embaixo 400, laterais 72. */
const SAFE = {top: 270, side: 72};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const ease = (f: number, a: number, d = 12) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: EXPO});
const out = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [1, 0], clamp);
const pop = (f: number, a: number) => {
  const p = interpolate(f, [a, a + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.2))});
  return {opacity: interpolate(f, [a, a + 4], [0, 1], clamp), transform: `scale(${0.6 + 0.4 * p})`};
};
const H: React.CSSProperties = {fontFamily: BALOO, fontWeight: 800, lineHeight: 0.98, letterSpacing: '-0.01em'};

/* fundo azul com a grade de linhas claras, andando devagar */
const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const shift = (f * 1.6) % 260;
  const kick = Math.exp(-((f % BEAT) / 3));
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, ${B1} 0%, ${B2} 100%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -600, top: -600, width: 2400, height: 3200, transform: `rotate(-9deg) translate(${shift}px, ${shift * 0.4}px)`}}>
        {Array.from({length: 11}).map((_, i) => (
          <div key={`v${i}`} style={{position: 'absolute', left: i * 260, top: 0, width: 16, height: '100%', background: `rgba(130,190,255,${0.2 + 0.12 * kick})`, filter: 'blur(1px)'}} />
        ))}
        {Array.from({length: 14}).map((_, i) => (
          <div key={`h${i}`} style={{position: 'absolute', top: i * 260, left: 0, height: 16, width: '100%', background: 'rgba(130,190,255,0.18)', filter: 'blur(1px)'}} />
        ))}
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, rgba(255,255,255,0.08), rgba(0,0,0,0) 60%)'}} />
    </AbsoluteFill>
  );
};

const Handle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: SAFE.side, top: SAFE.top + 4, opacity: ease(f, 2), display: 'flex', alignItems: 'center', gap: 10}}>
      <span style={{fontFamily: BALOO, fontWeight: 800, fontSize: 34, color: B2, background: WH, borderRadius: 999, padding: '4px 20px 0'}}>@parafusossheara</span>
    </div>
  );
};

const CheckDot: React.FC<{s: number}> = ({s}) => (
  <span style={{width: s, height: s, borderRadius: s / 2, background: YE, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24" fill="none" stroke={B2} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
  </span>
);

/* ícone do WhatsApp (Simple Icons, CC0) em branco sobre o verde */
const WhatsIcon: React.FC<{s: number}> = ({s}) => (
  <div style={{width: s, height: s, borderRadius: s / 2, background: WA, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <svg width={s * 0.58} height={s * 0.58} viewBox="0 0 24 24"><path d={siWhatsapp.path} fill={WH} /></svg>
  </div>
);

/* ---------- 1. chegou reposição ---------- */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  if (f > T.s2 + 4) return null;
  const o = out(f, T.s2 - 4, 6);
  const card = interpolate(f, [14, 26], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 350, ...H, fontSize: 132}}>
        <div style={{color: WH, ...pop(f, 2)}}>Chegou</div>
        <div style={{color: YE, ...pop(f, 7)}}>reposição!</div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 660, height: 700, borderRadius: 36, overflow: 'hidden', border: `8px solid ${WH}`, boxShadow: '0 30px 70px rgba(0,0,0,0.35)', opacity: card, transform: `translateY(${(1 - card) * 60}px) rotate(${-2 * card}deg)`}}>
        <Img src={staticFile('sheara/pilha.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.2 - 0.003 * f})`}} />
      </div>
      {/* selo girando */}
      <div style={{position: 'absolute', right: SAFE.side + 6, top: 600, width: 190, height: 190, borderRadius: 100, background: YE, color: B2, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: BALOO, fontWeight: 800, fontSize: 40, lineHeight: 0.95, boxShadow: '0 16px 40px rgba(0,0,0,0.35)', ...pop(f, 26), rotate: `${-14 + Math.sin(f / 6) * 8}deg`}}>
        ESTOQUE<br />NOVO
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1400, fontFamily: BALOO, fontWeight: 700, fontSize: 44, color: WH, opacity: ease(f, 30, 8)}}>
        Parafuso autobrocante para telha
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. o produto ---------- */
const CARD = {x: SAFE.side, y: 510, w: 440, h: 760};
const PARTS: {y: number; t: string; s: string}[] = [
  {y: 0.1, t: 'Cabeça sextavada', s: 'aperto rápido na parafusadeira'},
  {y: 0.26, t: 'Arruela de vedação', s: 'não deixa a água passar'},
  {y: 0.55, t: 'Rosca firme', s: 'fixação que não solta'},
  {y: 0.88, t: 'Ponta broca', s: 'fura e fixa sem pré-furo'},
];
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const A = T.s2;
  if (f < A || f > T.s3 + 4) return null;
  const o = ease(f, A, 6) * out(f, T.s3 - 4, 6);
  const card = interpolate(f, [A + 2, A + 14], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  const imgH = CARD.w / (446 / 728);
  const imgTop = CARD.y + (CARD.h - imgH) / 2;
  const screwX = CARD.x + CARD.w * 0.47;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 350, ...H, fontSize: 72, color: WH, ...pop(f, A + 1)}}>
        Parafuso autobrocante<br /><span style={{color: YE}}>para telha</span>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 32, background: '#F2F2F2', overflow: 'hidden', border: `6px solid ${WH}`, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(0,0,0,0.35)', opacity: card, transform: `translateX(${(1 - card) * -60}px) rotate(${(1 - card) * -4}deg)`}}>
        <Img src={staticFile('sheara/parafuso.jpg')} style={{position: 'absolute', left: 0, top: imgTop - CARD.y, width: CARD.w, height: imgH}} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {PARTS.map((p, i) => {
          const at = A + 12 + i * Math.round(BEAT);
          const y = imgTop + p.y * imgH;
          const ty = 600 + i * 170;
          const pr = ease(f, at, 14);
          return (
            <g key={i} opacity={pr}>
              <circle cx={screwX} cy={y} r={11} fill={YE} stroke={B2} strokeWidth={3} />
              <path d={`M${screwX + 14},${y} L${CARD.x + CARD.w + 30},${y} L${CARD.x + CARD.w + 56},${ty + 28}`} stroke={YE} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pr} />
            </g>
          );
        })}
      </svg>
      {PARTS.map((p, i) => {
        const pr = ease(f, A + 16 + i * Math.round(BEAT), 8);
        return (
          <div key={p.t} style={{position: 'absolute', left: CARD.x + CARD.w + 60, right: SAFE.side, top: 600 + i * 170, opacity: pr, transform: `translateX(${(1 - pr) * 24}px)`}}>
            <div style={{fontFamily: BALOO, fontWeight: 800, fontSize: 42, lineHeight: 1, color: YE}}>{p.t}</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 25, color: WH, marginTop: 6, lineHeight: 1.25}}>{p.s}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1320, fontFamily: BALOO, fontWeight: 700, fontSize: 40, color: WH, opacity: ease(f, A + 80, 8)}}>
        Ideal para fixar <span style={{color: YE}}>telha metálica</span> em estrutura de aço.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 3. estoque e preço ---------- */
const BADGES = ['Estoque cheio', 'Preço bom', 'Pronta entrega'];
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const A = T.s3;
  if (f < A || f > T.s4 + 4) return null;
  const o = ease(f, A, 6) * out(f, T.s4 - 4, 6);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 460}}>
        {BADGES.map((b, i) => (
          <div key={b} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: i ? 46 : 0, transformOrigin: 'left center', ...pop(f, A + 2 + i * Math.round(BEAT))}}>
            <CheckDot s={96} />
            <span style={{...H, fontSize: 112, color: i === 1 ? YE : WH}}>{b}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1110, fontFamily: BALOO, fontWeight: 700, fontSize: 46, lineHeight: 1.15, color: WH, opacity: ease(f, A + 46, 8)}}>
        Há <span style={{color: YE}}>27 anos</span> atendendo a<br />Vila Jaguara e região.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. chame no WhatsApp ---------- */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const A = T.s4;
  if (f < A) return null;
  const pulse = 1 + 0.08 * Math.exp(-((f % BEAT) / 4));
  return (
    <AbsoluteFill style={{opacity: ease(f, A, 6)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', ...pop(f, A + 4)}}>
        <div style={{transform: `scale(${pulse})`, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.35))'}}><WhatsIcon s={230} /></div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 720, textAlign: 'center', ...H, fontSize: 128}}>
        <div style={{color: WH, ...pop(f, A + 8)}}>Chame no</div>
        <div style={{color: YE, ...pop(f, A + 14)}}>WhatsApp</div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1010, textAlign: 'center', fontFamily: BALOO, fontWeight: 800, fontSize: 52, color: WH, opacity: ease(f, A + 24, 8)}}>
        e peça seu orçamento
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1150, display: 'flex', justifyContent: 'center', ...pop(f, A + 34)}}>
        <span style={{fontFamily: BALOO, fontWeight: 800, fontSize: 40, color: B2, background: WH, borderRadius: 999, padding: '8px 30px 2px'}}>@parafusossheara</span>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1300, textAlign: 'center', fontFamily: INTER, fontWeight: 600, fontSize: 32, color: 'rgba(255,255,255,0.85)', opacity: ease(f, A + 44, 8)}}>
        ou responda este story
      </div>
    </AbsoluteFill>
  );
};

/* ---------- sons ---------- */
type Cue = [number, string, number];
const cues: Cue[] = [
  [0, 'impact', 0.35], [2, 'click', 0.4], [7, 'click', 0.4], [26, 'open', 0.35],
  [70, 'whoosh', 0.3], [82, 'tick', 0.3], [96, 'tick', 0.3], [110, 'tick', 0.3], [124, 'tick', 0.3],
  [197, 'whoosh', 0.3], [199, 'impact', 0.3], [213, 'impact', 0.3], [227, 'impact', 0.3],
  [281, 'whoosh', 0.3], [283, 'received', 0.45], [300, 'success', 0.3],
]
const Sfx: React.FC = () => (
  <>
    {cues.map(([x, n, v], i) => (
      <Sequence key={i} from={x} durationInFrames={60} layout="none">
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </>
);

const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const o = Math.max(...[T.s2, T.s3, T.s4].map((x) => (f >= x - 1 && f < x + 6 ? 1 - (f - x + 1) / 7 : 0)));
  return <AbsoluteFill style={{background: WH, opacity: o * 0.55, pointerEvents: 'none'}} />;
};

export const Sheara: React.FC = () => {
  const f = useCurrentFrame();
  const beat = 1 + 0.012 * Math.exp(-((f % BEAT) / 3));
  return (
    <AbsoluteFill>
      <Bg />
      <AbsoluteFill style={{transform: `scale(${beat})`}}>
        <S1 />
        <S2 />
        <S3 />
        <S4 />
      </AbsoluteFill>
      <Handle />
      <Flash />
      <Grain opacity={0.04} />
      <Sfx />
      <Audio src={staticFile('music/trilha-animada-13.wav')} volume={0.55} />
    </AbsoluteFill>
  );
};
