"""Gera uma trilha animada (house/pop) sintetizada, sem direitos autorais.
Uso: python3 gerar-trilha-animada.py DURACAO SAIDA.wav [BPM]"""
import sys
import wave
from pathlib import Path

import numpy as np

SR = 44100
DUR = float(sys.argv[1])
OUT = Path(sys.argv[2])
BPM = float(sys.argv[3]) if len(sys.argv) > 3 else 128
BEAT = 60 / BPM
n = int(SR * DUR)
t = np.arange(n) / SR
rng = np.random.default_rng(11)
drums = np.zeros(n)
music = np.zeros(n)


def midi(m):
    return 440 * 2 ** ((m - 69) / 12)


def place(buf, sig, start, gain=1.0):
    i = int(start * SR)
    if i >= n or i < 0:
        return
    j = min(n, i + len(sig))
    buf[i:j] += gain * sig[: j - i]


def tone(f, d, harm=6, decay=0.2, attack=0.003):
    tt = np.arange(int(SR * d)) / SR
    s = sum(np.sin(2 * np.pi * f * k * tt) / k for k in range(1, harm + 1))
    return s * np.clip(tt / attack, 0, 1) * np.exp(-tt / decay)


beats = int(DUR / BEAT) + 1
CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
ROOT = [45, 41, 48, 43]
for b in range(beats):
    tb = b * BEAT
    bar = b // 4
    # bumbo em todo tempo
    tt = np.arange(int(SR * 0.3)) / SR
    f = 45 + 110 * np.exp(-tt / 0.025)
    place(drums, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.13), tb, 0.9)
    # palma no 2 e no 4
    if b % 2 == 1:
        L = int(SR * 0.22)
        nz = rng.standard_normal(L)
        nz = nz - np.convolve(nz, np.ones(12) / 12, mode='same')
        env = np.zeros(L)
        tt = np.arange(L) / SR
        for k, off in enumerate((0, 0.012, 0.024)):
            env += (tt >= off) * np.exp(-(tt - off).clip(0) / (0.012 if k < 2 else 0.07))
        place(drums, nz * env, tb, 0.28)
    # chimbal: fechado nas colcheias, aberto no contratempo
    for h, op in ((0.0, False), (0.5, True), (0.25, False), (0.75, False)):
        L = int(SR * (0.16 if op else 0.04))
        nz = rng.standard_normal(L)
        nz = nz - np.convolve(nz, np.ones(3) / 3, mode='same')
        tt = np.arange(L) / SR
        place(drums, nz * np.exp(-tt / (0.06 if op else 0.01)), tb + h * BEAT, 0.12 if op else 0.07)
    # baixo no contratempo
    place(music, tone(midi(ROOT[bar % 4]), BEAT * 0.45, harm=5, decay=0.12), tb + BEAT / 2, 0.35)
    # acorde marcado (stab) no contratempo do 2 e do 4
    if b % 2 == 1:
        for m in CH[bar % 4]:
            place(music, tone(midi(m + 12), 0.35, harm=7, decay=0.09), tb + BEAT / 2, 0.11)
    # notinha de sintetizador em semicolcheias no último tempo de cada compasso
    if b % 4 == 3:
        for k, m in enumerate([CH[bar % 4][0] + 24, CH[bar % 4][2] + 12, CH[bar % 4][1] + 24, CH[bar % 4][2] + 24]):
            place(music, tone(midi(m), 0.18, harm=3, decay=0.06), tb + k * BEAT / 4, 0.07)

# "sidechain": a música abaixa um pouco a cada bumbo
duck = np.ones(n)
for b in range(beats):
    i = int(b * BEAT * SR)
    L = int(SR * BEAT * 0.6)
    seg = 1 - 0.45 * np.exp(-np.arange(L) / (SR * 0.08))
    j = min(n, i + L)
    if i < n:
        duck[i:j] = np.minimum(duck[i:j], seg[: j - i])
mix = drums + music * duck
mix *= np.clip(t / 0.05, 0, 1) * np.clip((DUR - t) / 2.0, 0, 1)  # fade de 2 s no fim
mix = mix / (np.max(np.abs(mix)) + 1e-9) * 0.85
OUT.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(OUT), 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('ok', OUT, DUR, 's', BPM, 'bpm')
