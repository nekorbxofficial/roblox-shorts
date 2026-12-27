import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const nekoNukeShortConfig = {
  id: 'NekoNukeShort',
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 450,
};

type R6Props = {
  x: number;
  y: number;
  head: string;
  torso: string;
  arm: string;
  leg: string;
  aL?: number;
  aR?: number;
  lL?: number;
  lR?: number;
  rot?: number;
  ears?: boolean;
  laugh?: boolean;
};

const R6: React.FC<R6Props> = ({x, y, head, torso, arm, leg, aL = 0, aR = 0, lL = 0, lR = 0, rot = 0, ears, laugh}) => {
  const b: React.CSSProperties = {position: 'absolute', border: '4px solid #111', boxSizing: 'border-box'};
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 320, height: 405, transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%'}}>
      {ears && (
        <>
          <div style={{...b, left: 118, top: -28, width: 34, height: 40, background: head, transform: 'rotate(-20deg)'}} />
          <div style={{...b, left: 168, top: -28, width: 34, height: 40, background: head, transform: 'rotate(20deg)'}} />
        </>
      )}
      <div style={{...b, left: 120, top: 0, width: 80, height: 80, background: head, borderRadius: 14}}>
        <div style={{position: 'absolute', left: 18, top: 24, width: 10, height: 14, background: '#111'}} />
        <div style={{position: 'absolute', left: 46, top: 24, width: 10, height: 14, background: '#111'}} />
        <div style={{position: 'absolute', left: 20, top: 50, width: 36, height: laugh ? 16 : 5, background: '#111', borderRadius: 6}} />
      </div>
      <div style={{...b, left: 80, top: 85, width: 160, height: 160, background: torso}} />
      <div style={{...b, left: 0, top: 85, width: 80, height: 160, background: arm, transform: `rotate(${aL}deg)`, transformOrigin: '50% 10%'}} />
      <div style={{...b, left: 240, top: 85, width: 80, height: 160, background: arm, transform: `rotate(${aR}deg)`, transformOrigin: '50% 10%'}} />
      <div style={{...b, left: 80, top: 245, width: 80, height: 160, background: leg, transform: `rotate(${lL}deg)`, transformOrigin: '50% 0%'}} />
      <div style={{...b, left: 160, top: 245, width: 80, height: 160, background: leg, transform: `rotate(${lR}deg)`, transformOrigin: '50% 0%'}} />
    </div>
  );
};

const Robux: React.FC<{x: number; y: number; size: number}> = ({x, y, size}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: size,
      height: size,
      background: '#00b06f',
      border: '6px solid #111',
      transform: 'rotate(45deg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <span style={{transform: 'rotate(-45deg)', fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: size * 0.4, color: '#fff'}}>R$</span>
  </div>
);

const caps = ['PLS 1 ROBUX', "it's just a TINY item", 'LOL fine', "don't spend it all in one place", 'ADMIN NUKE: 1 R$', 'WAIT WHAT', 'worth it'];
const shakeAmp = [28, 12, 18, 10, 20, 45, 6];
const NOOB = {head: '#f5cd30', torso: '#0d69ac', arm: '#f5cd30', leg: '#4b974b'};
const NEKO = {head: '#f2f2f2', torso: '#1b1b1b', arm: '#f2f2f2', leg: '#1b1b1b'};

export const NekoNukeShort: React.FC = () => {
  const f = useCurrentFrame();
  const s = Math.floor(f / 2);
  const seg = f < 45 ? 0 : f < 120 ? 1 : f < 180 ? 2 : f < 270 ? 3 : f < 315 ? 4 : f < 375 ? 5 : 6;
  const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

  const amp = shakeAmp[seg];
  const jx = Math.sin(f * 2.3) * amp;
  const jy = Math.cos(f * 3.1) * amp;

  const zoom = [
    interpolate(f, [0, 6], [1, 1.8], cl),
    f < 90 ? interpolate(f, [45, 50], [1.8, 1.2], cl) : interpolate(f, [90, 95], [1.2, 1.8], cl),
    interpolate(f, [120, 126], [1.7, 1], cl),
    f >= 200 && f < 230 ? 1.5 : 1.1,
    1,
    1.1,
    interpolate(f, [375, 450], [1, 1.4], cl),
  ][seg];
  const origin = ['340px 1040px', f < 90 ? '760px 1040px' : '560px 1100px', '760px 1040px', '540px 1100px', '540px 960px', '540px 1000px', '540px 1200px'][seg];
  const panX = seg === 1 ? interpolate(f, [45, 51], [-500, 0], cl) : 0;
  const tiltY = seg === 6 ? interpolate(f, [375, 390, 400], [900, 900, 0], cl) : 0;

  const red = seg >= 5;
  const sky = !red ? '#7ec0ee' : seg === 5 ? (s % 3 === 0 ? '#ff0000' : '#8b0000') : '#5a0000';

  const jit = s % 2 ? 15 : -15;
  let noob = {x: 180, y: 990, aL: 0, aR: 0, lL: 0, lR: 0, rot: 0};
  let neko = {x: 600, y: 990, aL: 0, aR: 0, rot: 0, show: seg >= 1, laugh: false};

  if (seg === 0) noob = {...noob, aL: 170 + jit, aR: -170 - jit, rot: jit / 5};
  if (seg === 1) noob = {...noob, aL: 170 + jit, aR: -90};
  if (seg === 2) {
    noob = {...noob, aR: -90};
    neko = {...neko, rot: -12 + (s % 4 < 2 ? 0 : -6), aL: 20 + jit, aR: -20 - jit, laugh: true};
  }
  if (seg === 3) {
    noob = {...noob, aR: -90};
    neko = {...neko, aL: 90};
  }
  if (seg === 5) {
    const t = s - 157;
    neko = {...neko, y: 990 - t * t * 4 - t * 30, rot: t * 40, aL: 160, aR: -160};
    noob = {...noob, aL: 170 + jit, aR: -170 - jit};
  }
  if (seg === 6) {
    const d = s % 8 < 4;
    neko = {...neko, show: false};
    noob = {x: 380, y: 990, aL: d ? 140 : 30, aR: d ? -30 : -140, lL: d ? 12 : -6, lR: d ? 6 : -12, rot: d ? 6 : -6};
  }

  const robuxX = interpolate(f, [195, 225], [640, 340], cl);
  const robuxY = interpolate(f, [195, 210, 225], [1090, 900, 1090], cl);
  const buyScale = interpolate(f, [290, 296], [1, 1.6], cl);
  const clicked = f >= 300;

  return (
    <AbsoluteFill style={{background: sky, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${jx + panX}px, ${jy + tiltY}px) scale(${zoom})`, transformOrigin: origin}}>
        <div style={{position: 'absolute', left: -400, right: -400, top: 1380, bottom: -800, background: '#a3a2a5', backgroundImage: 'repeating-linear-gradient(0deg,#8f8e91 0 4px,transparent 4px 120px),repeating-linear-gradient(90deg,#8f8e91 0 4px,transparent 4px 120px)'}} />

        {seg === 6 && (
          <div style={{position: 'absolute', left: 520, top: -500, width: 40, height: 40, background: '#fff8a0', borderRadius: '50%', boxShadow: `0 0 ${s % 2 ? 40 : 20}px #fff`}} />
        )}

        {neko.show && <R6 {...NEKO} x={neko.x} y={neko.y} aL={neko.aL} aR={neko.aR} rot={neko.rot} ears laugh={neko.laugh} />}
        <R6 {...NOOB} {...noob} />

        {seg >= 1 && seg <= 2 && <div style={{position: 'absolute', left: 540, top: 1140, width: 34, height: 34, background: '#ff66cc', border: '4px solid #111'}} />}
        {seg === 3 && f >= 195 && <Robux x={robuxX} y={robuxY} size={90} />}
      </AbsoluteFill>

      {seg === 4 && (
        <AbsoluteFill style={{background: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center', transform: `translate(${jx}px, ${jy}px)`}}>
          <div style={{width: 760, height: 720, background: '#2b2d31', border: '8px solid #111', borderRadius: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around'}}>
            <div style={{width: 260, height: 260, background: '#3a3a3a', border: '6px solid #ff2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{width: 150, height: 150, borderRadius: '50%', background: '#ff2a2a', border: '6px solid #111'}} />
            </div>
            <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 64, color: '#fff'}}>ADMIN NUKE - 1 R$</div>
            <div style={{width: 360, height: 120, background: clicked ? '#0a7a4d' : '#00b06f', border: '6px solid #111', borderRadius: 16, transform: `scale(${buyScale})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 70, color: '#fff'}}>BUY</div>
          </div>
        </AbsoluteFill>
      )}

      {seg === 5 && <AbsoluteFill style={{background: '#ff0000', opacity: s % 2 ? 0.35 : 0}} />}

      {seg !== 4 && (
        <div style={{position: 'absolute', top: '30%', height: '35%', left: '6%', right: '15%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
          <span style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 92, lineHeight: 1.1, color: '#fff', WebkitTextStroke: '6px #000', paintOrder: 'stroke fill', textTransform: seg === 3 || seg === 6 ? 'none' : 'uppercase'}}>
            {caps[seg]}
          </span>
        </div>
      )}

      <div style={{position: 'absolute', bottom: '26%', width: '100%', textAlign: 'center', fontFamily: 'Arial Black, Arial', fontSize: 38, color: 'rgba(255,255,255,0.75)', WebkitTextStroke: '2px #000', paintOrder: 'stroke fill'}}>
        @nekorbx
      </div>
    </AbsoluteFill>
  );
};
