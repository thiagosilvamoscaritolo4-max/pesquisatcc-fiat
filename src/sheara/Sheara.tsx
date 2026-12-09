import '../fonts';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/baloo-2/700.css';
import '@fontsource/baloo-2/800.css';
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from '../components';

export const SHEARA_DURATION = 450; // 15 s: cabe num story e no status do WhatsApp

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
  const shift = (f * 0.6) % 260;
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, ${B1} 0%, ${B2} 100%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -600, top: -600, width: 2400, height: 3200, transform: `rotate(-9deg) translate(${shift}px, ${shift * 0.4}px)`}}>
        {Array.from({length: 11}).map((_, i) => (
          <div key={`v${i}`} style={{position: 'absolute', left: i * 260, top: 0, width: 16, height: '100%', background: 'rgba(130,190,255,0.22)', filter: 'blur(1px)'}} />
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

/* ícone do WhatsApp (balão + telefone) */
const WhatsIcon: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="24" fill={WA} />
    <path d="M24 10.5a13.5 13.5 0 0 0-11.7 20.2L10.5 37.5l7-1.8A13.5 13.5 0 1 0 24 10.5z" fill="none" stroke={WH} strokeWidth={2.6} strokeLinejoin="round" />
    <path d="M19.2 17.6c.4-.9.8-.9 1.2-.9h1c.3 0 .7.1.9.7l1.2 2.9c.1.3.1.6-.1.9l-.8 1c-.2.3-.2.6 0 .9a10 10 0 0 0 4.4 3.9c.3.2.7.1.9-.1l1-1.2c.3-.3.6-.4 1-.2l2.8 1.3c.4.2.6.4.6.8 0 1-.5 2.2-1.6 2.7-1.1.6-2.7.7-5-.3-2.6-1.1-4.9-3.6-6-5.6-1.1-1.9-1.3-3.4-.8-4.6.2-.6.5-1 .9-1.2z" fill={WH} />
  </svg>
);

/* ---------- 1. chegou reposição ---------- */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 96) return null;
  const o = out(f, 86);
  const card = ease(f, 18, 16);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 350, ...H, fontSize: 132}}>
        <div style={{color: WH, ...pop(f, 4)}}>Chegou</div>
        <div style={{color: YE, ...pop(f, 10)}}>reposição!</div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 660, height: 700, borderRadius: 36, overflow: 'hidden', border: `8px solid ${WH}`, boxShadow: '0 30px 70px rgba(0,0,0,0.35)', opacity: card, transform: `translateY(${(1 - card) * 60}px) rotate(${-2 * card}deg)`}}>
        <Img src={staticFile('sheara/pilha.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.0015 * f})`}} />
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1400, fontFamily: BALOO, fontWeight: 700, fontSize: 44, color: WH, opacity: ease(f, 34)}}>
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
  const A = 90;
  if (f < A || f > 262) return null;
  const o = ease(f, A, 12) * out(f, 252);
  const card = ease(f, A + 4, 18);
  const imgH = CARD.w / (446 / 728);
  const imgTop = CARD.y + (CARD.h - imgH) / 2;
  const screwX = CARD.x + CARD.w * 0.47;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 350, ...H, fontSize: 72, color: WH, opacity: ease(f, A + 2)}}>
        Parafuso autobrocante<br /><span style={{color: YE}}>para telha</span>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 32, background: '#F2F2F2', overflow: 'hidden', border: `6px solid ${WH}`, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(0,0,0,0.35)', opacity: card, transform: `translateX(${(1 - card) * -60}px) rotate(${(1 - card) * -4}deg)`}}>
        <Img src={staticFile('sheara/parafuso.jpg')} style={{position: 'absolute', left: 0, top: imgTop - CARD.y, width: CARD.w, height: imgH}} />
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {PARTS.map((p, i) => {
          const at = A + 26 + i * 22;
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
        const pr = ease(f, A + 32 + i * 22, 12);
        return (
          <div key={p.t} style={{position: 'absolute', left: CARD.x + CARD.w + 60, right: SAFE.side, top: 600 + i * 170, opacity: pr, transform: `translateX(${(1 - pr) * 24}px)`}}>
            <div style={{fontFamily: BALOO, fontWeight: 800, fontSize: 42, lineHeight: 1, color: YE}}>{p.t}</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 25, color: WH, marginTop: 6, lineHeight: 1.25}}>{p.s}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1320, fontFamily: BALOO, fontWeight: 700, fontSize: 40, color: WH, opacity: ease(f, A + 120)}}>
        Ideal para fixar <span style={{color: YE}}>telha metálica</span> em estrutura de aço.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 3. estoque e preço ---------- */
const BADGES = ['Estoque cheio', 'Preço bom', 'Pronta entrega'];
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const A = 258;
  if (f < A || f > 360) return null;
  const o = ease(f, A, 8) * out(f, 350);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 460}}>
        {BADGES.map((b, i) => (
          <div key={b} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: i ? 46 : 0, transformOrigin: 'left center', ...pop(f, A + 8 + i * 18)}}>
            <CheckDot s={96} />
            <span style={{...H, fontSize: 112, color: i === 1 ? YE : WH}}>{b}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1110, fontFamily: BALOO, fontWeight: 700, fontSize: 46, lineHeight: 1.15, color: WH, opacity: ease(f, A + 64)}}>
        Há <span style={{color: YE}}>27 anos</span> atendendo a<br />Vila Jaguara e região.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. chame no WhatsApp ---------- */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const A = 356;
  if (f < A) return null;
  const pulse = 1 + 0.06 * Math.max(0, Math.sin((f - A - 20) / 5));
  return (
    <AbsoluteFill style={{opacity: ease(f, A, 8)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', ...pop(f, A + 4)}}>
        <div style={{transform: `scale(${pulse})`, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.35))'}}><WhatsIcon s={230} /></div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 720, textAlign: 'center', ...H, fontSize: 128}}>
        <div style={{color: WH, ...pop(f, A + 12)}}>Chame no</div>
        <div style={{color: YE, ...pop(f, A + 18)}}>WhatsApp</div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1010, textAlign: 'center', fontFamily: BALOO, fontWeight: 800, fontSize: 52, color: WH, opacity: ease(f, A + 30)}}>
        e peça seu orçamento
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1150, display: 'flex', justifyContent: 'center', opacity: ease(f, A + 40)}}>
        <span style={{fontFamily: BALOO, fontWeight: 800, fontSize: 40, color: B2, background: WH, borderRadius: 999, padding: '8px 30px 2px'}}>@parafusossheara</span>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1300, textAlign: 'center', fontFamily: INTER, fontWeight: 600, fontSize: 32, color: 'rgba(255,255,255,0.85)', opacity: ease(f, A + 50)}}>
        ou responda este story
      </div>
    </AbsoluteFill>
  );
};

/* ---------- sons ---------- */
type Cue = [number, string, number];
const cues: Cue[] = [
  [0, 'impact', 0.45], [4, 'click', 0.5], [10, 'click', 0.5], [90, 'whoosh', 0.35],
  [116, 'tick', 0.35], [138, 'tick', 0.35], [160, 'tick', 0.35], [182, 'tick', 0.35],
  [258, 'whoosh', 0.35], [266, 'impact', 0.35], [284, 'impact', 0.35], [302, 'impact', 0.35],
  [356, 'whoosh', 0.35], [362, 'received', 0.5], [376, 'success', 0.4],
];
const Sfx: React.FC = () => (
  <>
    {cues.map(([x, n, v], i) => (
      <Sequence key={i} from={x} durationInFrames={60} layout="none">
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </>
);

export const Sheara: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <S1 />
    <S2 />
    <S3 />
    <S4 />
    <Handle />
    <Grain opacity={0.04} />
    <Sfx />
    <Audio src={staticFile('music/trilha-comercial-15.wav')} volume={0.4} />
  </AbsoluteFill>
);
