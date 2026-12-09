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

export const SHEARA_DURATION = 600; // 20 s, no ritmo da música (128 BPM)
const BEAT = (30 * 60) / 128; // 14,06 quadros por batida
const T = {s2: 84, s3: 239, s4: 463};
// uma tela para cada argumento (4 batidas cada)
const SLIDES = [239, 295, 351, 407];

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

/* ---------- 3. uma tela por argumento ---------- */
const ICONS: Record<string, string[]> = {
  box: ['M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z', 'M3.27 6.96L12 12.01l8.73-5.05', 'M12 22.08V12', 'M16.5 9.4l-9-5.19'],
  tag: ['M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z', 'M7 7h.01'],
  truck: ['M1 3h15v13H1z', 'M16 8h4l3 3v5h-7V8z', 'M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'],
  star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
};
const EMPH: {lines: string[]; sub: string; icon: string; yellow?: boolean}[] = [
  {lines: ['Estoque', 'cheio'], sub: 'Reposição nova, chegou agora', icon: 'box'},
  {lines: ['Preço', 'bom!'], sub: 'Aproveite!', icon: 'tag', yellow: true},
  {lines: ['Pronta', 'entrega'], sub: 'Há 27 anos atendendo a Vila Jaguara e região', icon: 'truck'},
  {lines: ['Condições', 'incríveis'], sub: 'Fale com a gente e confira', icon: 'star'},
];
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const i = SLIDES.findIndex((x, k) => f >= x && f < (SLIDES[k + 1] ?? T.s4));
  if (i < 0) return null;
  const A = SLIDES[i];
  const e = EMPH[i];
  const fg = e.yellow ? B2 : WH;
  const accent = e.yellow ? B2 : YE;
  const shake = f - A < 8 ? Math.sin((f - A) * 2.6) * 10 * (1 - (f - A) / 8) : 0;
  return (
    <AbsoluteFill>
      {e.yellow && <AbsoluteFill style={{background: YE}} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', ...pop(f, A)}}>
        <div style={{width: 230, height: 230, borderRadius: 115, background: e.yellow ? B2 : YE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', transform: `rotate(${Math.sin(f / 5) * 6}deg)`}}>
          <svg width={130} height={130} viewBox="0 0 24 24" fill="none" stroke={e.yellow ? YE : B2} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            {ICONS[e.icon].map((d, k) => <path key={k} d={d} />)}
          </svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 770, textAlign: 'center', ...H, fontSize: e.lines[0].length > 8 ? 150 : 176, lineHeight: 0.9, transform: `translateX(${shake}px)`}}>
        <div style={{color: fg, ...pop(f, A + 3)}}>{e.lines[0]}</div>
        <div style={{color: accent, ...pop(f, A + 7)}}>{e.lines[1]}</div>
      </div>
      <div style={{position: 'absolute', left: SAFE.side, right: SAFE.side, top: 1180, textAlign: 'center', fontFamily: BALOO, fontWeight: 700, fontSize: 42, lineHeight: 1.15, color: fg, opacity: ease(f, A + 14, 8)}}>
        {e.sub}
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
  [T.s2, 'whoosh', 0.3], ...[0, 1, 2, 3].map((i): Cue => [T.s2 + 12 + i * Math.round(BEAT), 'tick', 0.3]),
  ...SLIDES.map((x): Cue => [x, 'impact', 0.32]),
  [T.s4, 'whoosh', 0.3], [T.s4 + 2, 'received', 0.45], [T.s4 + 19, 'success', 0.3],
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
  const o = Math.max(...[T.s2, ...SLIDES, T.s4].map((x) => (f >= x - 1 && f < x + 6 ? 1 - (f - x + 1) / 7 : 0)));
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
      <Audio src={staticFile('music/trilha-animada-20.wav')} volume={0.55} />
    </AbsoluteFill>
  );
};
