import '../fonts';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Grain} from '../components';
import {fonts} from '../theme';

export const SHEARA_DURATION = 450; // 15 s: cabe num story e no status do WhatsApp

/* Área segura (Stories do Instagram + Status do WhatsApp): topo 270, embaixo 400, laterais 72. */
const SAFE = {top: 270, bottom: 1920 - 400, side: 72};
const Y = '#FFC400';
const K = '#111111';
const W = '#FFFFFF';
const INTER = "'Inter', sans-serif";
const COND = fonts.display;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const ease = (f: number, a: number, d = 12) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: EXPO});
const out = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [1, 0], clamp);
/** "Carimbo": entra grande e assenta. */
const slam = (f: number, a: number) => {
  const p = interpolate(f, [a, a + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  return {opacity: interpolate(f, [a, a + 3], [0, 1], clamp), transform: `scale(${1.6 - 0.6 * p})`};
};

const Check: React.FC<{s?: number}> = ({s = 64}) => (
  <span style={{width: s, height: s, borderRadius: s / 2, background: Y, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={s * 0.6} height={s * 0.6} viewBox="0 0 24 24" fill="none" stroke={K} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
  </span>
);

/* fundo: foto do estoque com zoom lento e escurecida */
const Pile: React.FC<{dark: number}> = ({dark}) => {
  const f = useCurrentFrame();
  const s = 1.18 - 0.0004 * f;
  return (
    <AbsoluteFill>
      <Img src={staticFile('sheara/pilha.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`}} />
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dark}) 0%, rgba(0,0,0,${dark * 0.75}) 45%, rgba(0,0,0,${dark}) 100%)`}} />
    </AbsoluteFill>
  );
};

const Brand: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: SAFE.side, top: SAFE.top + 6, display: 'flex', alignItems: 'center', gap: 12, opacity: ease(f, 2)}}>
      <span style={{background: Y, color: K, fontFamily: COND, fontWeight: 900, fontSize: 34, letterSpacing: '0.06em', padding: '6px 16px', borderRadius: 10}}>SHEARA PARAFUSOS</span>
    </div>
  );
};

/* ---------- 1. chegou reposição ---------- */
const S1: React.FC = () => {
  const f = useCurrentFrame();
  if (f > 96) return null;
  const o = out(f, 86);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 640, fontFamily: COND, fontWeight: 900, lineHeight: 0.92, textTransform: 'uppercase'}}>
        <div style={{fontSize: 150, color: W, ...slam(f, 6)}}>Chegou</div>
        <div style={{marginTop: 14, ...slam(f, 14)}}>
          <span style={{display: 'inline-block', fontSize: 150, color: K, background: Y, padding: '6px 22px 0', borderRadius: 12}}>reposição!</span>
        </div>
        <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 40, color: W, textTransform: 'none', marginTop: 40, opacity: ease(f, 34)}}>Parafuso autobrocante para telha</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 2. o produto ---------- */
const CARD = {x: SAFE.side, y: 510, w: 440, h: 760};
// posição das partes na foto (0–1 da altura da imagem)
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
  const imgH = CARD.w / (446 / 728); // altura da foto dentro do cartão (largura cheia)
  const imgTop = CARD.y + (CARD.h - imgH) / 2;
  const screwX = CARD.x + CARD.w * 0.47;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 350, fontFamily: COND, fontWeight: 900, fontSize: 66, lineHeight: 0.95, color: W, textTransform: 'uppercase', opacity: ease(f, A + 2)}}>
        Parafuso autobrocante<br /><span style={{color: Y}}>para telha</span>
      </div>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, borderRadius: 28, background: '#F2F2F2', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', opacity: card, transform: `translateX(${(1 - card) * -60}px) rotate(${(1 - card) * -4}deg)`}}>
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
              <circle cx={screwX} cy={y} r={11} fill={Y} stroke={K} strokeWidth={3} />
              <path d={`M${screwX + 14},${y} L${CARD.x + CARD.w + 30},${y} L${CARD.x + CARD.w + 56},${ty + 28}`} stroke={Y} strokeWidth={4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pr} />
            </g>
          );
        })}
      </svg>
      {PARTS.map((p, i) => {
        const at = A + 32 + i * 22;
        const pr = ease(f, at, 12);
        return (
          <div key={p.t} style={{position: 'absolute', left: CARD.x + CARD.w + 60, right: SAFE.side, top: 600 + i * 170, opacity: pr, transform: `translateX(${(1 - pr) * 24}px)`}}>
            <div style={{fontFamily: COND, fontWeight: 900, fontSize: 44, lineHeight: 1, color: Y, textTransform: 'uppercase'}}>{p.t}</div>
            <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 25, color: W, marginTop: 6, lineHeight: 1.25}}>{p.s}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1320, fontFamily: INTER, fontWeight: 700, fontSize: 34, color: W, opacity: ease(f, A + 120)}}>
        Ideal para fixar <span style={{color: Y}}>telha metálica</span> em estrutura de aço.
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
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 470}}>
        {BADGES.map((b, i) => (
          <div key={b} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: i ? 54 : 0, transformOrigin: 'left center', ...slam(f, A + 8 + i * 18)}}>
            <Check s={92} />
            <span style={{fontFamily: COND, fontWeight: 900, fontSize: 128, lineHeight: 0.9, color: i === 1 ? Y : W, textTransform: 'uppercase'}}>{b}</span>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1120, fontFamily: INTER, fontWeight: 700, fontSize: 38, color: W, opacity: ease(f, A + 64)}}>
        Reposição nova, chegou agora.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 4. chamada ---------- */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const A = 356;
  if (f < A) return null;
  const bounce = Math.abs(Math.sin((f - A) / 6)) * 18;
  return (
    <AbsoluteFill style={{opacity: ease(f, A, 8)}}>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 560, fontFamily: COND, fontWeight: 900, lineHeight: 0.92, textTransform: 'uppercase'}}>
        <div style={{fontSize: 118, color: W, ...slam(f, A + 4)}}>Garanta o seu</div>
        <div style={{marginTop: 16, ...slam(f, A + 12)}}>
          <span style={{display: 'inline-block', fontSize: 118, color: K, background: Y, padding: '6px 20px 0', borderRadius: 12}}>peça seu orçamento</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1040, fontFamily: INTER, fontWeight: 700, fontSize: 40, color: W, opacity: ease(f, A + 30)}}>
        Responda esta mensagem e fale com a gente.
      </div>
      {/* seta apontando para o campo de resposta (abaixo da área segura) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300 + bounce, display: 'flex', justifyContent: 'center', opacity: ease(f, A + 40)}}>
        <svg width={120} height={140} viewBox="0 0 24 28" fill="none" stroke={Y} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v22M3 15l9 9 9-9" /></svg>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- sons ---------- */
type Cue = [number, string, number];
const cues: Cue[] = [
  [0, 'impact', 0.5], [6, 'click', 0.5], [14, 'click', 0.5], [90, 'whoosh', 0.35],
  [116, 'tick', 0.35], [138, 'tick', 0.35], [160, 'tick', 0.35], [182, 'tick', 0.35],
  [258, 'whoosh', 0.35], [266, 'impact', 0.4], [284, 'impact', 0.4], [302, 'impact', 0.4],
  [356, 'whoosh', 0.35], [368, 'success', 0.45],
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

export const Sheara: React.FC = () => {
  const f = useCurrentFrame();
  const dark = f < 90 ? 0.55 : f < 258 ? 0.86 : f < 356 ? 0.7 : 0.8;
  return (
    <AbsoluteFill style={{background: K}}>
      <Pile dark={dark} />
      <S1 />
      <S2 />
      <S3 />
      <S4 />
      <Brand />
      <Grain opacity={0.05} />
      <Sfx />
      <Audio src={staticFile('music/trilha-comercial-15.wav')} volume={0.4} />
    </AbsoluteFill>
  );
};
