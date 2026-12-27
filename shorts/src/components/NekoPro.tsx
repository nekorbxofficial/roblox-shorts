import React from 'react';

export type Expression = 'chill' | 'panic' | 'locked' | 'victory' | 'dead';

interface NekoProProps {
  expression?: Expression;
  leftArm?: number;
  rightArm?: number;
  leftLeg?: number;
  rightLeg?: number;
  lean?: number;
  scale?: number;
  sweat?: boolean;
  holdingPhone?: boolean;
}

export const NekoPro: React.FC<NekoProProps> = ({
  expression = 'chill',
  leftArm = 25,
  rightArm = -25,
  leftLeg = 15,
  rightLeg = -15,
  lean = 0,
  scale = 1,
  sweat = false,
  holdingPhone = false,
}) => {
  return (
    <svg
      width={320 * scale}
      height={420 * scale}
      viewBox="-160 -180 320 420"
      style={{ overflow: 'visible', transform: `rotate(${lean}deg)` }}
    >
      {/* Cat Ears */}
      <polygon points="-58,-95 -75,-165 -18,-122" fill="#FFFFFF" stroke="#111" strokeWidth="10" strokeLinejoin="round" />
      <polygon points="-53,-105 -64,-146 -28,-121" fill="#FF6B9E" />
      <polygon points="58,-95 75,-165 18,-122" fill="#FFFFFF" stroke="#111" strokeWidth="10" strokeLinejoin="round" />
      <polygon points="53,-105 64,-146 28,-121" fill="#FF6B9E" />

      {/* Torso */}
      <line x1="0" y1="-15" x2="0" y2="110" stroke="#111" strokeWidth="14" strokeLinecap="round" />

      {/* Left Arm */}
      <g transform={`translate(0, 10) rotate(${leftArm})`}>
        <line x1="0" y1="0" x2="-65" y2="65" stroke="#111" strokeWidth="12" strokeLinecap="round" />
      </g>

      {/* Right Arm + Optional Phone */}
      <g transform={`translate(0, 10) rotate(${rightArm})`}>
        <line x1="0" y1="0" x2="65" y2="65" stroke="#111" strokeWidth="12" strokeLinecap="round" />
        {holdingPhone && (
          <g transform="translate(65, 55) rotate(-25)">
            <rect x="-14" y="-26" width="28" height="50" rx="5" fill="#1E293B" stroke="#111" strokeWidth="5" />
            <rect x="-10" y="-20" width="20" height="36" fill={expression === 'panic' ? '#EF4444' : '#38BDF8'} />
          </g>
        )}
      </g>

      {/* Legs */}
      <g transform={`translate(0, 110) rotate(${leftLeg})`}>
        <line x1="0" y1="0" x2="-35" y2="95" stroke="#111" strokeWidth="13" strokeLinecap="round" />
      </g>
      <g transform={`translate(0, 110) rotate(${rightLeg})`}>
        <line x1="0" y1="0" x2="35" y2="95" stroke="#111" strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* Head */}
      <circle cx="0" cy="-70" r="62" fill="#FFFFFF" stroke="#111" strokeWidth="11" />

      {/* Headband */}
      <path d="M -59 -88 Q 0 -106 59 -88" fill="none" stroke="#FF6B9E" strokeWidth="11" strokeLinecap="round" />

      {/* Expressions */}
      {expression === 'chill' && (
        <>
          <line x1="-30" y1="-72" x2="-10" y2="-72" stroke="#111" strokeWidth="7" strokeLinecap="round" />
          <line x1="10" y1="-72" x2="30" y2="-72" stroke="#111" strokeWidth="7" strokeLinecap="round" />
          <path d="M -10 -48 Q 0 -42 10 -48" fill="none" stroke="#111" strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {expression === 'panic' && (
        <>
          <circle cx="-22" cy="-72" r="14" fill="#FFF" stroke="#111" strokeWidth="6" />
          <circle cx="-22" cy="-72" r="4" fill="#111" />
          <circle cx="22" cy="-72" r="14" fill="#FFF" stroke="#111" strokeWidth="6" />
          <circle cx="22" cy="-72" r="4" fill="#111" />
          <ellipse cx="0" cy="-40" rx="14" ry="18" fill="#111" />
        </>
      )}

      {expression === 'locked' && (
        <>
          <line x1="-36" y1="-82" x2="-8" y2="-70" stroke="#111" strokeWidth="8" strokeLinecap="round" />
          <line x1="36" y1="-82" x2="8" y2="-70" stroke="#111" strokeWidth="8" strokeLinecap="round" />
          <circle cx="-20" cy="-66" r="5" fill="#111" />
          <circle cx="20" cy="-66" r="5" fill="#111" />
          <line x1="-14" y1="-44" x2="14" y2="-44" stroke="#111" strokeWidth="7" strokeLinecap="round" />
        </>
      )}

      {expression === 'victory' && (
        <>
          <path d="M -32 -70 Q -20 -86 -8 -70" fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
          <path d="M 8 -70 Q 20 -86 32 -70" fill="none" stroke="#111" strokeWidth="8" strokeLinecap="round" />
          <path d="M -20 -50 Q 0 -24 20 -50 Z" fill="#EF4444" stroke="#111" strokeWidth="6" />
        </>
      )}

      {expression === 'dead' && (
        <>
          <circle cx="-22" cy="-70" r="5" fill="#111" />
          <circle cx="22" cy="-70" r="5" fill="#111" />
          <line x1="-16" y1="-44" x2="16" y2="-44" stroke="#111" strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {/* Anime Sweat Drop */}
      {sweat && (
        <path
          d="M 52 -105 Q 64 -85 52 -75 Q 40 -85 52 -105 Z"
          fill="#38BDF8"
          stroke="#111"
          strokeWidth="4"
        />
      )}
    </svg>
  );
};
