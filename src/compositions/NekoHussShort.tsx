import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CaptionBand} from '../components/CaptionBand';
import {NekoR6Mascot, type NekoR6Pose} from '../components/NekoR6Mascot';
import {holdStep, snapOvershoot, stiffShake} from '../helpers/motion';
import {COLORS, FONT_FAMILY, VIDEO_HEIGHT, VIDEO_WIDTH} from '../helpers/theme';

/**
 * Silent audio cue markers (no local SFX/TTS assets exist in this repo yet).
 * Wire <Audio /> components at these frame offsets once audio files are added.
 */
export const AUDIO_MARKERS = [
  {frame: 0, timeSec: 0.0, cue: 'ambient_baseplate_hum_low'},
  {frame: 105, timeSec: 3.5, cue: 'dry_huss_sfx_beat_1'},
  {frame: 225, timeSec: 7.5, cue: 'dry_huss_sfx_beat_2'},
  {frame: 345, timeSec: 11.5, cue: 'vine_boom_plus_huss_shout'},
] as const;

const BEAT_1_FRAME = 105; // 3.5s
const BEAT_1_HOLD_START = 135; // 4.5s
const BEAT_2_FRAME = 225; // 7.5s
const BEAT_2_HOLD_START = 255; // 8.5s
const BEAT_3_FRAME = 345; // 11.5s
const BEAT_3_PAYOFF_START = 360; // 12.0s

const SkyClouds: React.FC<{opacity: number}> = ({opacity}) => (
  <svg
    width={VIDEO_WIDTH}
    height={700}
    viewBox={`0 0 ${VIDEO_WIDTH} 700`}
    style={{position: 'absolute', top: 120, left: 0, opacity, pointerEvents: 'none'}}
  >
    <g fill="#FFFFFF">
      <ellipse cx={210} cy={180} rx={120} ry={40} />
      <ellipse cx={255} cy={156} rx={78} ry={42} />
      <ellipse cx={165} cy={166} rx={62} ry={34} />

      <ellipse cx={860} cy={270} rx={145} ry={42} />
      <ellipse cx={820} cy={240} rx={82} ry={44} />
      <ellipse cx={910} cy={248} rx={68} ry={34} />

      <ellipse cx={540} cy={470} rx={110} ry={28} opacity={0.55} />
    </g>
  </svg>
);

const SpeedLines: React.FC<{frame: number}> = ({frame}) => {
  const stepped = holdStep(frame, 2);
  const rays = Array.from({length: 22}, (_, i) => {
    const angle = i * (360 / 22) + (stepped % 6) * 2.5;
    const width = i % 2 === 0 ? 11 : 5;
    const inner = i % 3 === 0 ? 350 : 410;
    return (
      <g key={i} transform={`translate(${VIDEO_WIDTH / 2}, 520) rotate(${angle})`}>
        <polygon
          points={`${-width},${inner} ${width},${inner} ${width * 2.6},1300 ${-width * 2.6},1300`}
          fill={i % 3 === 0 ? '#FFD6E6' : i % 2 === 0 ? COLORS.captionAlert : '#FFFFFF'}
          opacity={i % 2 === 0 ? 0.36 : 0.2}
        />
      </g>
    );
  });

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
    >
      {rays}
    </svg>
  );
};

export const NekoHussShort: React.FC = () => {
  const frame = useCurrentFrame();

  const isBeat0 = frame < BEAT_1_FRAME;
  const isBeat1 = frame >= BEAT_1_FRAME && frame < BEAT_2_FRAME;
  const isBeat2 = frame >= BEAT_2_FRAME && frame < BEAT_3_FRAME;
  const isBeat3 = frame >= BEAT_3_FRAME;

  // Gentle idle breathing bob & soft tail/hair sway (deadpan living feel)
  const breathY = Math.sin((frame / 30) * Math.PI * 1.15) * (isBeat3 ? 2.5 : 4.2);
  const tailSway = Math.sin((frame / 30) * Math.PI * 0.9) * (isBeat2 ? 4 : isBeat3 ? 7 : 3);
  const hairSway = Math.sin((frame / 30) * Math.PI * 0.75 + 0.6) * (isBeat3 ? 2.2 : 1.0);

  // Deterministic stiff ear twitch during the deadpan Beat 0 silence
  const twitchLeft =
    (frame >= 40 && frame <= 43) || (frame >= 76 && frame <= 79) ? -14 : 0;

  let pose: NekoR6Pose;
  let cameraScale = 1.0;
  let cameraY = 0;
  let shake = {x: 0, y: 0, rotate: 0};
  let captionText = '...';
  let captionColor: string = COLORS.captionWhite;
  let captionFontSize = 112;
  let captionScale = 1.0;
  let captionRotate = 0;
  let captionStroke = 10;
  let captionLetterSpacing: number | undefined;

  if (isBeat0) {
    // 0.0 - 3.5s: Deadpan idle stare "..."
    const stepped = holdStep(frame, 15);
    const dotCount = (Math.floor(stepped / 15) % 3) + 1;
    captionText = '.'.repeat(dotCount);
    captionColor = COLORS.captionWhite;
    captionFontSize = 116;
    captionScale = 1.0;
    captionStroke = 7;
    captionLetterSpacing = 12;
    pose = {
      expression: 'idle',
      headRotateDeg: 0,
      headShiftY: breathY * 0.35,
      leftEarDeg: twitchLeft,
      rightEarDeg: 0,
      torsoRotateDeg: 0,
      leftArmDeg: 4,
      rightArmDeg: -4,
      leftLegDeg: 0,
      rightLegDeg: 0,
      squashX: 1,
      squashY: 1,
      breathY,
      tailSwayDeg: tailSway,
      hairSwayDeg: hairSway,
    };
  } else if (isBeat1) {
    // 3.5 - 7.5s: "Huss." beat 1 — stiff R6 snap + overshoot, subtle camera creep on 4.5s-7.5s hold
    const local = frame - BEAT_1_FRAME;
    const holdProgress = Math.max(
      0,
      Math.min(1, (frame - BEAT_1_HOLD_START) / (BEAT_2_FRAME - BEAT_1_HOLD_START))
    );
    const creepScale = holdProgress * 0.075;
    const creepY = holdProgress * -14;

    cameraScale = snapOvershoot(local, 1.0, 1.1, 0.32, 2, 3) + creepScale;
    cameraY = snapOvershoot(local, 0, -16, 0.2, 2, 3) + creepY;
    captionText = 'Huss.';
    captionColor = COLORS.captionWhite;
    captionFontSize = 118;
    captionScale = snapOvershoot(local, 1.24, 1.0, 0.2, 2, 3);
    captionStroke = 10;
    pose = {
      expression: 'huss1',
      headRotateDeg: snapOvershoot(local, 0, -5, 0.28, 2, 3),
      headShiftY: snapOvershoot(local, 0, 7, 0.3, 2, 3) + breathY * 0.3,
      leftEarDeg: snapOvershoot(local, 0, -12, 0.3, 2, 3),
      rightEarDeg: snapOvershoot(local, 0, 8, 0.3, 2, 3),
      torsoRotateDeg: snapOvershoot(local, 0, -2, 0.25, 2, 3),
      leftArmDeg: snapOvershoot(local, 4, 16, 0.25, 2, 3),
      rightArmDeg: snapOvershoot(local, -4, -14, 0.25, 2, 3),
      leftLegDeg: 0,
      rightLegDeg: 0,
      squashX: snapOvershoot(local, 1.0, 1.03, 0.45, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.97, 0.45, 1, 3),
      breathY: breathY * 0.85,
      tailSwayDeg: tailSway,
      hairSwayDeg: hairSway,
    };
  } else if (isBeat2) {
    // 7.5 - 11.5s: "Huss." beat 2 — tighter zoom, stiff jerk, steady tension creep on 8.5s-11.5s hold
    const local = frame - BEAT_2_FRAME;
    const holdProgress = Math.max(
      0,
      Math.min(1, (frame - BEAT_2_HOLD_START) / (BEAT_3_FRAME - BEAT_2_HOLD_START))
    );
    const creepScale = holdProgress * 0.095;
    const creepY = holdProgress * -18;

    cameraScale = snapOvershoot(local, 1.175, 1.24, 0.35, 2, 3) + creepScale;
    cameraY = snapOvershoot(local, -30, -34, 0.2, 2, 3) + creepY;
    shake = local < 9 ? stiffShake(local, 10, 9, 0.0) : {x: 0, y: 0, rotate: 0};
    captionText = 'Huss.';
    captionColor = COLORS.captionAlert;
    captionFontSize = 132;
    captionScale = snapOvershoot(local, 1.28, 1.0, 0.2, 2, 3);
    captionRotate = -2;
    captionStroke = 11;
    pose = {
      expression: 'huss2',
      headRotateDeg: snapOvershoot(local, -5, 6, 0.32, 2, 3),
      headShiftY: snapOvershoot(local, 7, 10, 0.35, 2, 3) + breathY * 0.25,
      leftEarDeg: snapOvershoot(local, -12, -22, 0.3, 2, 3),
      rightEarDeg: snapOvershoot(local, 8, 22, 0.3, 2, 3),
      torsoRotateDeg: snapOvershoot(local, -2, 3, 0.3, 2, 3),
      leftArmDeg: snapOvershoot(local, 16, 36, 0.3, 2, 3),
      rightArmDeg: snapOvershoot(local, -14, -36, 0.3, 2, 3),
      leftLegDeg: snapOvershoot(local, 0, -4, 0.2, 2, 2),
      rightLegDeg: snapOvershoot(local, 0, 4, 0.2, 2, 2),
      squashX: snapOvershoot(local, 1.0, 1.05, 0.45, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.95, 0.45, 1, 3),
      breathY: breathY * 0.7,
      tailSwayDeg: tailSway,
      hairSwayDeg: hairSway,
    };
  } else {
    // 11.5 - 15.0s: "HUSS!" — hard zoom jump, impact flash, sharper micro-shake on 12.0s-15.0s payoff
    const local = frame - BEAT_3_FRAME;
    const inPayoff = frame >= BEAT_3_PAYOFF_START;
    const impactShake = stiffShake(local, 34, 18, 0.28);
    const microShake = inPayoff
      ? stiffShake(frame, 18, 1, 1.0)
      : {x: 0, y: 0, rotate: 0};

    cameraScale = snapOvershoot(local, 1.335, 1.54, 0.22, 1, 4);
    cameraY = snapOvershoot(local, -52, -46, 0.2, 1, 4);
    shake = inPayoff
      ? {
          x: Math.round(impactShake.x * 0.35 + microShake.x * 0.85),
          y: Math.round(impactShake.y * 0.35 + microShake.y * 0.85),
          rotate: Number((microShake.rotate * 0.95).toFixed(2)),
        }
      : impactShake;
    captionText = 'HUSS!';
    captionColor = COLORS.captionPunch;
    captionFontSize = 188;
    captionScale = snapOvershoot(local, 1.42, 1.0, 0.25, 2, 3);
    captionRotate = local % 4 < 2 ? -3 : 3;
    captionStroke = 13;
    pose = {
      expression: 'scream',
      headRotateDeg: local % 4 < 2 ? -3 : 3,
      headShiftY: snapOvershoot(local, 10, -8, 0.35, 1, 3),
      leftEarDeg: -30,
      rightEarDeg: 30,
      torsoRotateDeg: local % 6 < 3 ? -2 : 2,
      leftArmDeg: snapOvershoot(local, 36, 130, 0.22, 2, 3),
      rightArmDeg: snapOvershoot(local, -36, -130, 0.22, 2, 3),
      leftLegDeg: -9,
      rightLegDeg: 9,
      squashX: snapOvershoot(local, 1.0, 1.08, 0.35, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.93, 0.35, 1, 3),
      breathY: 0,
      tailSwayDeg: tailSway,
      hairSwayDeg: hairSway,
    };
  }

  // Background gradient switches hard on beats
  const skyTop = isBeat3
    ? COLORS.skyPunchTop
    : isBeat2
      ? COLORS.skyTenseTop
      : COLORS.skyTop;
  const skyBottom = isBeat3
    ? COLORS.skyPunchBottom
    : isBeat2
      ? COLORS.skyTenseBottom
      : COLORS.skyBottom;
  const baseTop = isBeat3
    ? COLORS.baseplatePunch
    : isBeat2
      ? COLORS.baseplateTense
      : COLORS.baseplateTop;

  // Hard 2-frame impact flash right on BEAT_3_FRAME
  const punchFlashOpacity =
    frame === BEAT_3_FRAME ? 0.8 : frame === BEAT_3_FRAME + 1 ? 0.38 : 0;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 68%, ${baseTop} 68%, #18101A 100%)`,
        overflow: 'hidden',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Soft clouds for Beat 0-2 atmosphere */}
      {!isBeat3 ? <SkyClouds opacity={isBeat2 ? 0.26 : 0.78} /> : null}

      {/* Roblox-style baseplate stud horizon */}
      <div
        style={{
          position: 'absolute',
          left: -120,
          right: -120,
          top: 990,
          height: 1000,
          backgroundColor: baseTop,
          borderTop: `10px solid ${COLORS.outline}`,
          backgroundImage:
            'radial-gradient(rgba(0,0,0,0.18) 12px, transparent 13px)',
          backgroundSize: '84px 64px',
        }}
      />

      {/* Comic speed lines only on the HUSS! climax */}
      {isBeat3 ? <SpeedLines frame={frame} /> : null}

      {/* Camera rig for hard zoom, tension creep, and crisp micro-shake */}
      <AbsoluteFill
        style={{
          transform: `translate(${shake.x}px, ${shake.y + cameraY}px) rotate(${shake.rotate}deg) scale(${cameraScale})`,
          transformOrigin: '540px 472px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 290,
            left: (VIDEO_WIDTH - 560) / 2,
          }}
        >
          <NekoR6Mascot pose={pose} />
        </div>
      </AbsoluteFill>

      {/* Subtle cinematic edge vignette */}
      <AbsoluteFill
        style={{
          background:
            isBeat3
              ? 'radial-gradient(circle at 50% 42%, rgba(0,0,0,0) 48%, rgba(16,4,10,0.52) 100%)'
              : 'radial-gradient(circle at 50% 44%, rgba(0,0,0,0) 58%, rgba(18,12,24,0.22) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Safe-zone caption band (middle-lower band, clear of face/ears) */}
      <CaptionBand
        text={captionText}
        color={captionColor}
        fontSize={captionFontSize}
        scale={captionScale}
        offsetX={isBeat3 ? Math.round(shake.x * 0.45) : 0}
        offsetY={isBeat3 ? Math.round(shake.y * 0.45) : 0}
        rotateDeg={captionRotate}
        strokeWidth={captionStroke}
        letterSpacing={captionLetterSpacing}
      />

      {/* Impact punch flash on HUSS! entry */}
      {punchFlashOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            opacity: punchFlashOpacity,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
