import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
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
const BEAT_2_FRAME = 225; // 7.5s
const BEAT_3_FRAME = 345; // 11.5s

const SpeedLines: React.FC<{frame: number}> = ({frame}) => {
  const stepped = holdStep(frame, 2);
  const rays = Array.from({length: 20}, (_, i) => {
    const angle = i * 18 + (stepped % 6) * 2.5;
    const width = i % 2 === 0 ? 12 : 6;
    const inner = i % 3 === 0 ? 360 : 420;
    return (
      <g key={i} transform={`translate(${VIDEO_WIDTH / 2}, 540) rotate(${angle})`}>
        <polygon
          points={`${-width},${inner} ${width},${inner} ${width * 2.8},1250 ${-width * 2.8},1250`}
          fill={i % 3 === 0 ? COLORS.captionAlert : '#FFFFFF'}
          opacity={i % 2 === 0 ? 0.42 : 0.24}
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
  const {fps} = useVideoConfig();

  const isBeat0 = frame < BEAT_1_FRAME;
  const isBeat1 = frame >= BEAT_1_FRAME && frame < BEAT_2_FRAME;
  const isBeat2 = frame >= BEAT_2_FRAME && frame < BEAT_3_FRAME;
  const isBeat3 = frame >= BEAT_3_FRAME;

  // Deterministic stiff ear twitch during the deadpan Beat 0 silence
  const twitchLeft =
    (frame >= 42 && frame <= 45) || (frame >= 78 && frame <= 81) ? -14 : 0;

  let pose: NekoR6Pose;
  let cameraScale = 1.0;
  let cameraY = 0;
  let shake = {x: 0, y: 0, rotate: 0};
  let captionText = '...';
  let captionColor: string = COLORS.captionWhite;
  let captionFontSize = 112;
  let captionScale = 1.0;
  let captionRotate = 0;
  let captionBadge: string | undefined;

  if (isBeat0) {
    // 0.0 - 3.5s: Deadpan idle stare "..."
    const stepped = holdStep(frame, 15);
    const dotCount = (Math.floor(stepped / 15) % 3) + 1;
    captionText = '.'.repeat(dotCount);
    captionColor = COLORS.captionWhite;
    captionFontSize = 118;
    captionScale = 1.0;
    pose = {
      expression: 'idle',
      headRotateDeg: 0,
      headShiftY: 0,
      leftEarDeg: twitchLeft,
      rightEarDeg: 0,
      torsoRotateDeg: 0,
      leftArmDeg: 4,
      rightArmDeg: -4,
      leftLegDeg: 0,
      rightLegDeg: 0,
      squashX: 1,
      squashY: 1,
    };
  } else if (isBeat1) {
    // 3.5 - 7.5s: "Huss." beat 1 — stiff R6 snap + short overshoot
    const local = frame - BEAT_1_FRAME;
    cameraScale = snapOvershoot(local, 1.0, 1.12, 0.35, 2, 3);
    cameraY = snapOvershoot(local, 0, -18, 0.2, 2, 3);
    captionText = 'Huss.';
    captionColor = COLORS.captionWhite;
    captionFontSize = 116;
    captionScale = snapOvershoot(local, 1.24, 1.0, 0.2, 2, 3);
    captionBadge = 'BEAT 1';
    pose = {
      expression: 'huss1',
      headRotateDeg: snapOvershoot(local, 0, -5, 0.28, 2, 3),
      headShiftY: snapOvershoot(local, 0, 8, 0.3, 2, 3),
      leftEarDeg: snapOvershoot(local, 0, -12, 0.3, 2, 3),
      rightEarDeg: snapOvershoot(local, 0, 8, 0.3, 2, 3),
      torsoRotateDeg: snapOvershoot(local, 0, -2, 0.25, 2, 3),
      leftArmDeg: snapOvershoot(local, 4, 16, 0.25, 2, 3),
      rightArmDeg: snapOvershoot(local, -4, -14, 0.25, 2, 3),
      leftLegDeg: 0,
      rightLegDeg: 0,
      squashX: snapOvershoot(local, 1.0, 1.03, 0.5, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.97, 0.5, 1, 3),
    };
  } else if (isBeat2) {
    // 7.5 - 11.5s: "Huss." beat 2 — tighter zoom, stiffer jerk
    const local = frame - BEAT_2_FRAME;
    cameraScale = snapOvershoot(local, 1.12, 1.26, 0.35, 2, 3);
    cameraY = snapOvershoot(local, -18, -32, 0.2, 2, 3);
    shake = local < 8 ? stiffShake(local, 8, 8, 0.0) : {x: 0, y: 0, rotate: 0};
    captionText = 'Huss.';
    captionColor = COLORS.captionAlert;
    captionFontSize = 128;
    captionScale = snapOvershoot(local, 1.28, 1.0, 0.2, 2, 3);
    captionRotate = -2;
    captionBadge = 'BEAT 2';
    pose = {
      expression: 'huss2',
      headRotateDeg: snapOvershoot(local, -5, 6, 0.32, 2, 3),
      headShiftY: snapOvershoot(local, 8, 12, 0.35, 2, 3),
      leftEarDeg: snapOvershoot(local, -12, -22, 0.3, 2, 3),
      rightEarDeg: snapOvershoot(local, 8, 22, 0.3, 2, 3),
      torsoRotateDeg: snapOvershoot(local, -2, 3, 0.3, 2, 3),
      leftArmDeg: snapOvershoot(local, 16, 36, 0.3, 2, 3),
      rightArmDeg: snapOvershoot(local, -14, -36, 0.3, 2, 3),
      leftLegDeg: snapOvershoot(local, 0, -4, 0.2, 2, 2),
      rightLegDeg: snapOvershoot(local, 0, 4, 0.2, 2, 2),
      squashX: snapOvershoot(local, 1.0, 1.06, 0.45, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.94, 0.45, 1, 3),
    };
  } else {
    // 11.5 - 15.0s: "HUSS!" — hard zoom jump, stiff shake, impact flash
    const local = frame - BEAT_3_FRAME;
    cameraScale = snapOvershoot(local, 1.26, 1.56, 0.22, 1, 4);
    cameraY = snapOvershoot(local, -32, -48, 0.2, 1, 4);
    shake = stiffShake(local, 36, 42, 0.24);
    captionText = 'HUSS!';
    captionColor = COLORS.captionPunch;
    captionFontSize = 188;
    captionScale = snapOvershoot(local, 1.4, 1.0, 0.25, 2, 3);
    captionRotate = local % 4 < 2 ? -3 : 3;
    pose = {
      expression: 'scream',
      headRotateDeg: local % 4 < 2 ? -3 : 3,
      headShiftY: snapOvershoot(local, 12, -10, 0.35, 1, 3),
      leftEarDeg: -32,
      rightEarDeg: 32,
      torsoRotateDeg: local % 6 < 3 ? -2 : 2,
      leftArmDeg: snapOvershoot(local, 36, 134, 0.22, 2, 3),
      rightArmDeg: snapOvershoot(local, -36, -134, 0.22, 2, 3),
      leftLegDeg: -10,
      rightLegDeg: 10,
      squashX: snapOvershoot(local, 1.0, 1.1, 0.35, 1, 3),
      squashY: snapOvershoot(local, 1.0, 0.92, 0.35, 1, 3),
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
    frame === BEAT_3_FRAME ? 0.85 : frame === BEAT_3_FRAME + 1 ? 0.42 : 0;

  // Subtle timestamp pill for pacing clarity (stays out of face/ear/caption bands)
  const elapsedSec = (frame / fps).toFixed(1);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${skyTop} 0%, ${skyBottom} 68%, ${baseTop} 68%, #18141C 100%)`,
        overflow: 'hidden',
        fontFamily: FONT_FAMILY,
      }}
    >
      {/* Roblox-style baseplate stud horizon */}
      <div
        style={{
          position: 'absolute',
          left: -120,
          right: -120,
          top: 990,
          height: 1000,
          backgroundColor: baseTop,
          borderTop: `12px solid ${COLORS.outline}`,
          backgroundImage:
            'radial-gradient(rgba(0,0,0,0.22) 12px, transparent 13px)',
          backgroundSize: '84px 64px',
        }}
      />

      {/* Comic speed lines only on the HUSS! climax */}
      {isBeat3 ? <SpeedLines frame={frame} /> : null}

      {/* Top corner minimal timer chip */}
      <div
        style={{
          position: 'absolute',
          top: 72,
          left: 64,
          padding: '10px 20px',
          backgroundColor: 'rgba(13, 11, 16, 0.72)',
          border: '3px solid rgba(255,255,255,0.28)',
          borderRadius: 12,
          color: '#FFFFFF',
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: 1,
        }}
      >
        {elapsedSec}s
      </div>

      {/* Camera rig for hard zoom and stiff shake */}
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

      {/* Safe-zone caption band (middle-lower band, clear of face/ears) */}
      <CaptionBand
        text={captionText}
        color={captionColor}
        fontSize={captionFontSize}
        scale={captionScale}
        offsetX={isBeat3 ? Math.round(shake.x * 0.45) : 0}
        offsetY={isBeat3 ? Math.round(shake.y * 0.45) : 0}
        rotateDeg={captionRotate}
        badgeText={captionBadge}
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
