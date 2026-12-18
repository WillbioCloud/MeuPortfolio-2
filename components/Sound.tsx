import { useEffect, useRef, useState } from 'react';
import type { Language } from '../types';

// Filtered wind and a slowly shifting chord. Created only after a user gesture.
function createAmbience() {
  const ctx = new AudioContext();
  const output = ctx.createGain();
  output.gain.value = 0;
  output.connect(ctx.destination);
  const wind = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate);
  const data = wind.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1;
  const source = ctx.createBufferSource();
  source.buffer = wind;
  source.loop = true;
  const lowpass = ctx.createBiquadFilter();
  lowpass.frequency.value = 410;
  source.connect(lowpass).connect(output);
  source.start();
  [110, 164.81, 220.2, 277.18, 329.63].forEach((freq, i) => {
    const tone = ctx.createOscillator();
    const level = ctx.createGain();
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    tone.frequency.value = freq;
    level.gain.value = 0.075;
    depth.gain.value = 0.065;
    lfo.frequency.value = 0.031 + i * 0.015;
    lfo.connect(depth).connect(level.gain);
    tone.connect(level).connect(output);
    lfo.start();
    tone.start();
  });
  return { ctx, output };
}

export default function Sound({ language }: { language: Language }) {
  const audio = useRef<ReturnType<typeof createAmbience> | null>(null);
  const [active, setActive] = useState(false);
  useEffect(() => () => { void audio.current?.ctx.close(); }, []);

  async function toggle() {
    const { ctx, output } = audio.current ??= createAmbience();
    if (active) {
      await ctx.suspend();
    } else {
      await ctx.resume();
      output.gain.setTargetAtTime(0.24, ctx.currentTime, 0.45);
    }
    setActive(!active);
  }

  return <button className="sound" onClick={toggle} aria-pressed={active}>
    <span className="meter" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
    {language === 'pt' ? 'Som' : 'Sound'} {active ? 'on' : 'off'}
  </button>;
}
