import React from 'react';
import {COLORS} from '../helpers/theme';

export type NekoExpression = 'idle' | 'huss1' | 'huss2' | 'scream';

export interface NekoR6Pose {
  expression: NekoExpression;
  headRotateDeg: number;
  headShiftY: number;
  leftEarDeg: number;
  rightEarDeg: number;
  torsoRotateDeg: number;
  leftArmDeg: number;
  rightArmDeg: number;
  leftLegDeg: number;
  rightLegDeg: number;
  squashX: number;
  squashY: number;
  breathY?: number;
  tailSwayDeg?: number;
  hairSwayDeg?: number;
}

interface NekoR6MascotProps {
  pose: NekoR6Pose;
}

const AnimeEye: React.FC<{
  cx: number;
  cy: number;
  expression: NekoExpression;
  isLeft: boolean;
}> = ({cx, cy, expression, isLeft}) => {
  const dir = isLeft ? 1 : -1;
  const gradId = `nekoIrisGrad-${isLeft ? 'L' : 'R'}`;
  const isScream = expression === 'scream';
  const isHuss2 = expression === 'huss2';
  const isHuss1 = expression === 'huss1';

  // Side-eye shift on Beat 1 ("Huss.")
  const irisShiftX = isHuss1 ? 8 : isScream ? dir * 1.5 : 0;
  const irisShiftY = isHuss1 ? -1 : isScream ? 2 : 0;

  if (isScream) {
    return (
      <g>
        {/* Big wide shocked anime eye */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={29}
          ry={33}
          fill="#FFFFFF"
          stroke={COLORS.nekoInk}
          strokeWidth={5}
        />
        {/* Contracted glossy iris for dramatic HUSS shock */}
        <ellipse
          cx={cx + irisShiftX}
          cy={cy + irisShiftY}
          rx={14.5}
          ry={17.5}
          fill={`url(#${gradId})`}
          stroke={COLORS.nekoInk}
          strokeWidth={2.5}
        />
        <ellipse
          cx={cx + irisShiftX}
          cy={cy + irisShiftY + 1}
          rx={6}
          ry={7.5}
          fill={COLORS.nekoInk}
        />
        {/* Dual anime catchlights */}
        <circle cx={cx + irisShiftX - 5} cy={cy + irisShiftY - 7} r={5} fill="#FFFFFF" />
        <circle cx={cx + irisShiftX + 6} cy={cy + irisShiftY + 8} r={2.6} fill="#FFFFFF" />

        {/* Expressive sweeping upper eyelashes */}
        <path
          d={`M ${cx - 31 * dir} ${cy - 8} Q ${cx} ${cy - 39} ${cx + 28 * dir} ${cy - 13}`}
          fill="none"
          stroke={COLORS.nekoInk}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - 28 * dir} ${cy - 11} L ${cx - 38 * dir} ${cy - 20}`}
          stroke={COLORS.nekoInk}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - 12} ${cy + 33} Q ${cx} ${cy + 36} ${cx + 12} ${cy + 33}`}
          fill="none"
          stroke={COLORS.nekoInk}
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.75}
        />
      </g>
    );
  }

  // Large sparkling anime eye shape with soft lower rim
  const eyeRx = 26;
  const eyeRy = isHuss2 ? 25 : 27;
  const lidY = isHuss2 ? cy - 8 : isHuss1 ? cy - 9 : cy - 10;
  const lidTilt = isHuss2 ? 9 : isHuss1 ? 2.5 : 0;

  return (
    <g>
      <clipPath id={`eyeClip-${isLeft ? 'L' : 'R'}`}>
        <ellipse cx={cx} cy={cy + 2} rx={eyeRx - 1} ry={eyeRy - 1} />
      </clipPath>

      {/* Sclera */}
      <ellipse
        cx={cx}
        cy={cy + 2}
        rx={eyeRx}
        ry={eyeRy}
        fill="#FFFFFF"
        stroke={COLORS.nekoInk}
        strokeWidth={3.6}
      />

      <g clipPath={`url(#eyeClip-${isLeft ? 'L' : 'R'})`}>
        {/* Subtle upper sclera shadow for anime depth */}
        <rect
          x={cx - eyeRx - 4}
          y={cy - eyeRy}
          width={(eyeRx + 4) * 2}
          height={14}
          fill="#E8D8EE"
          opacity={0.7}
        />

        {/* Large glossy iris */}
        <ellipse
          cx={cx + irisShiftX}
          cy={cy + 6 + irisShiftY}
          rx={18.5}
          ry={22}
          fill={`url(#${gradId})`}
        />
        {/* Deep pupil */}
        <ellipse
          cx={cx + irisShiftX}
          cy={cy + 5 + irisShiftY}
          rx={9}
          ry={11}
          fill={COLORS.nekoInk}
        />
        {/* Luminous lower crescent reflection */}
        <path
          d={`M ${cx + irisShiftX - 11} ${cy + 18 + irisShiftY} Q ${cx + irisShiftX} ${cy + 27 + irisShiftY} ${cx + irisShiftX + 11} ${cy + 18 + irisShiftY}`}
          fill="none"
          stroke="#FFE1EE"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.95}
        />
        {/* Tiny side-sparkle */}
        <circle
          cx={cx + irisShiftX + 8.5}
          cy={cy + 12 + irisShiftY}
          r={3.2}
          fill="#FFFFFF"
        />
        {/* Big primary white catchlight */}
        <ellipse
          cx={cx + irisShiftX - 7}
          cy={cy - 1 + irisShiftY}
          rx={6.2}
          ry={7.4}
          fill="#FFFFFF"
          transform={`rotate(-18, ${cx + irisShiftX - 7}, ${cy - 1 + irisShiftY})`}
        />
      </g>

      {/* Upper eyelid cut (deadpan flat -> slight side-eye droop -> angled angry) */}
      <path
        d={`M ${cx - eyeRx - 6} ${cy - eyeRy - 12} L ${cx + eyeRx + 6} ${cy - eyeRy - 12} L ${cx + eyeRx + 6} ${lidY + dir * lidTilt} Q ${cx} ${lidY - 3} ${cx - eyeRx - 6} ${lidY - dir * lidTilt} Z`}
        fill={COLORS.nekoSkin}
      />

      {/* Curved dark upper eyelashes with anime wing ticks */}
      <path
        d={`M ${cx - (eyeRx + 3) * dir} ${lidY - lidTilt} Q ${cx} ${lidY - 5} ${cx + (eyeRx + 2) * dir} ${lidY + lidTilt}`}
        fill="none"
        stroke={COLORS.nekoInk}
        strokeWidth={isHuss2 ? 8.2 : 7.2}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - (eyeRx + 1) * dir} ${lidY - lidTilt - 1} L ${cx - (eyeRx + 11) * dir} ${lidY - lidTilt - 9}`}
        stroke={COLORS.nekoInk}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - (eyeRx - 2) * dir} ${lidY - lidTilt + 5} L ${cx - (eyeRx + 7) * dir} ${lidY - lidTilt + 1}`}
        stroke={COLORS.nekoInk}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Soft lower lash line */}
      <path
        d={`M ${cx - 13} ${cy + eyeRy + 2} Q ${cx} ${cy + eyeRy + 5} ${cx + 13} ${cy + eyeRy + 2}`}
        fill="none"
        stroke={COLORS.nekoInk}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.65}
      />
    </g>
  );
};

/**
 * Unmistakable anime cat-girl mascot (stylized/blocky enough for Roblox meme shorts).
 * Built from scratch with narrower shoulders, waist taper, pastel-pink/cream sailor top,
 * pleated dark-navy skirt, thigh-high socks, flowing cel-shaded hair, and prominent cat ears.
 */
export const NekoR6Mascot: React.FC<NekoR6MascotProps> = ({pose}) => {
  const {
    expression,
    headRotateDeg,
    headShiftY,
    leftEarDeg,
    rightEarDeg,
    torsoRotateDeg,
    leftArmDeg,
    rightArmDeg,
    leftLegDeg,
    rightLegDeg,
    squashX,
    squashY,
    breathY = 0,
    tailSwayDeg = 0,
    hairSwayDeg = 0,
  } = pose;

  const isScream = expression === 'scream';
  const isHuss2 = expression === 'huss2';
  const isHuss1 = expression === 'huss1';

  return (
    <svg
      width={560}
      height={760}
      viewBox="0 0 560 760"
      style={{overflow: 'visible', display: 'block'}}
    >
      <defs>
        <linearGradient id="nekoIrisGrad-L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEyeTop} />
          <stop offset="52%" stopColor={COLORS.nekoEyeMid} />
          <stop offset="100%" stopColor={COLORS.nekoEyeBottom} />
        </linearGradient>
        <linearGradient id="nekoIrisGrad-R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEyeTop} />
          <stop offset="52%" stopColor={COLORS.nekoEyeMid} />
          <stop offset="100%" stopColor={COLORS.nekoEyeBottom} />
        </linearGradient>
        <linearGradient id="nekoHairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoHairMid} />
          <stop offset="55%" stopColor={COLORS.nekoHair} />
          <stop offset="100%" stopColor={COLORS.nekoHairDark} />
        </linearGradient>
        <linearGradient id="nekoEarPink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEarInnerDeep} />
          <stop offset="100%" stopColor={COLORS.nekoEarInner} />
        </linearGradient>
        <linearGradient id="nekoCardigan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC8DA" />
          <stop offset="100%" stopColor={COLORS.nekoSailorPink} />
        </linearGradient>
        <linearGradient id="nekoSkirtFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoSkirt} />
          <stop offset="100%" stopColor={COLORS.nekoSkirtDark} />
        </linearGradient>
        <radialGradient id="nekoCheekBlush" cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={COLORS.nekoBlush}
            stopOpacity={isScream ? 0.88 : isHuss2 ? 0.72 : 0.56}
          />
          <stop offset="100%" stopColor={COLORS.nekoBlush} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse
        cx={280}
        cy={734}
        rx={isScream ? 158 : 132}
        ry={18}
        fill="rgba(22, 13, 25, 0.28)"
      />

      {/* Rig root anchored at feet for squash/stretch */}
      <g
        transform={`translate(280, 728) scale(${squashX}, ${squashY}) translate(-280, -728)`}
      >
        {/* Graceful curved fluffy cat tail behind body */}
        <g transform={`translate(0, ${breathY}) rotate(${tailSwayDeg}, 332, 488)`}>
          <path
            d={
              isScream
                ? 'M 332 490 C 414 456, 488 398, 496 304 C 500 264, 474 248, 464 276'
                : 'M 332 496 C 412 500, 466 458, 478 398 C 486 356, 462 332, 444 348'
            }
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <path
            d={
              isScream
                ? 'M 332 490 C 414 456, 488 398, 496 304 C 500 264, 474 248, 464 276'
                : 'M 332 496 C 412 500, 466 458, 478 398 C 486 356, 462 332, 444 348'
            }
            fill="none"
            stroke="url(#nekoHairGrad)"
            strokeWidth={22}
            strokeLinecap="round"
          />
          {/* Soft cream-pink tip */}
          <path
            d={
              isScream
                ? 'M 493 316 C 500 272, 478 250, 464 276'
                : 'M 477 402 C 486 360, 462 332, 444 348'
            }
            fill="none"
            stroke={COLORS.nekoEarTuft}
            strokeWidth={19}
            strokeLinecap="round"
          />
        </g>

        {/* Left Leg (slim feminine proportions + thigh-high socks + Mary Jane shoes) */}
        <g transform={`rotate(${leftLegDeg}, 244, 520)`}>
          <rect
            x={216}
            y={506}
            width={58}
            height={216}
            rx={14}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          {/* Thigh-high cream-white sock */}
          <rect x={218.5} y={576} width={53} height={114} fill={COLORS.nekoSock} />
          {/* Double navy & pastel-pink top stripes */}
          <rect x={218.5} y={584} width={53} height={8} fill={COLORS.nekoSockStripe} />
          <rect x={218.5} y={596} width={53} height={6} fill={COLORS.nekoSkirtTrim} />
          <rect
            x={216}
            y={506}
            width={58}
            height={216}
            rx={14}
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          {/* Cute Mary Jane shoe */}
          <rect
            x={212}
            y={682}
            width={64}
            height={42}
            rx={13}
            fill={COLORS.nekoShoe}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect x={216} y={712} width={56} height={8} rx={3} fill={COLORS.nekoShoeAccent} />
          <rect x={220} y={688} width={48} height={6} rx={3} fill={COLORS.nekoShoeAccent} />
          <circle cx={263} cy={691} r={3.2} fill={COLORS.nekoBell} />
        </g>

        {/* Right Leg */}
        <g transform={`rotate(${rightLegDeg}, 316, 520)`}>
          <rect
            x={286}
            y={506}
            width={58}
            height={216}
            rx={14}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect x={288.5} y={576} width={53} height={114} fill={COLORS.nekoSock} />
          <rect x={288.5} y={584} width={53} height={8} fill={COLORS.nekoSockStripe} />
          <rect x={288.5} y={596} width={53} height={6} fill={COLORS.nekoSkirtTrim} />
          <rect
            x={286}
            y={506}
            width={58}
            height={216}
            rx={14}
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect
            x={284}
            y={682}
            width={64}
            height={42}
            rx={13}
            fill={COLORS.nekoShoe}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect x={288} y={712} width={56} height={8} rx={3} fill={COLORS.nekoShoeAccent} />
          <rect x={292} y={688} width={48} height={6} rx={3} fill={COLORS.nekoShoeAccent} />
          <circle cx={297} cy={691} r={3.2} fill={COLORS.nekoBell} />
        </g>

        {/* Upper Body (narrower shoulders + waist taper) */}
        <g transform={`translate(0, ${breathY}) rotate(${torsoRotateDeg}, 280, 488)`}>
          {/* Long flowing anime back hair cascading past the waist */}
          <g transform={`rotate(${hairSwayDeg}, 280, 170)`}>
            <path
              d="M 164 140 Q 124 260 118 408 Q 116 490 144 548 L 174 514 L 194 558 L 234 528 L 280 546 L 326 528 L 366 558 L 386 514 L 416 548 Q 444 490 442 408 Q 436 260 396 140 Z"
              fill="url(#nekoHairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Cel-shaded flowing back hair highlight arcs */}
            <path
              d="M 156 260 Q 142 360 148 470"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={7}
              strokeLinecap="round"
              opacity={0.34}
            />
            <path
              d="M 404 260 Q 418 360 412 470"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={7}
              strokeLinecap="round"
              opacity={0.34}
            />
          </g>

          {/* Left Arm (narrower graceful shoulder placement & soft pastel cardigan sleeve) */}
          <g transform={`rotate(${leftArmDeg}, 202, 312)`}>
            <rect
              x={148}
              y={294}
              width={58}
              height={186}
              rx={18}
              fill="url(#nekoCardigan)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
            />
            {/* Cream sailor cuff with pink stripe */}
            <rect x={150.5} y={406} width={53} height={36} fill={COLORS.nekoSailorCream} />
            <rect x={150.5} y={415} width={53} height={6} fill={COLORS.nekoSailorPinkDeep} />
            <rect x={150.5} y={427} width={53} height={4} fill={COLORS.nekoSkirt} />
            <rect
              x={148}
              y={294}
              width={58}
              height={186}
              rx={18}
              fill="none"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
            />
            {/* Dainty hand */}
            <rect
              x={154}
              y={440}
              width={46}
              height={38}
              rx={14}
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={4.5}
            />
          </g>

          {/* Right Arm */}
          <g transform={`rotate(${rightArmDeg}, 358, 312)`}>
            <rect
              x={354}
              y={294}
              width={58}
              height={186}
              rx={18}
              fill="url(#nekoCardigan)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
            />
            <rect x={356.5} y={406} width={53} height={36} fill={COLORS.nekoSailorCream} />
            <rect x={356.5} y={415} width={53} height={6} fill={COLORS.nekoSailorPinkDeep} />
            <rect x={356.5} y={427} width={53} height={4} fill={COLORS.nekoSkirt} />
            <rect
              x={354}
              y={294}
              width={58}
              height={186}
              rx={18}
              fill="none"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
            />
            <rect
              x={360}
              y={440}
              width={46}
              height={38}
              rx={14}
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={4.5}
            />
          </g>

          {/* Fitted pastel-pink/cream cropped sailor neko torso with soft waist taper */}
          <path
            d="M 206 292 L 354 292 Q 348 378 338 456 L 222 456 Q 212 378 206 292 Z"
            fill={COLORS.nekoSailorCream}
            stroke={COLORS.nekoInk}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {/* Open pastel-pink cropped cardigan sides */}
          <path
            d="M 206 292 L 246 292 L 244 452 L 222 452 Q 212 376 206 292 Z"
            fill="url(#nekoCardigan)"
            stroke={COLORS.nekoInk}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <path
            d="M 354 292 L 314 292 L 316 452 L 338 452 Q 348 376 354 292 Z"
            fill="url(#nekoCardigan)"
            stroke={COLORS.nekoInk}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />

          {/* Classic sailor flap collar (cream with pink & navy border) */}
          <path
            d="M 202 292 L 358 292 L 334 344 L 280 358 L 226 344 Z"
            fill={COLORS.nekoSailorCream}
            stroke={COLORS.nekoInk}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M 218 298 L 234 336 L 280 348 L 326 336 L 342 298"
            fill="none"
            stroke={COLORS.nekoSailorPinkDeep}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          <path
            d="M 227 301 L 239 330 L 280 340 L 321 330 L 333 301"
            fill="none"
            stroke={COLORS.nekoSkirt}
            strokeWidth={2.5}
            strokeLinejoin="round"
            opacity={0.75}
          />

          {/* Soft collar ribbon bow */}
          <g transform="translate(280, 342)">
            <polygon
              points="0,0 -34,-15 -31,18"
              fill={COLORS.nekoRibbon}
              stroke={COLORS.nekoInk}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <polygon
              points="0,0 34,-15 31,18"
              fill={COLORS.nekoRibbon}
              stroke={COLORS.nekoInk}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {/* Bow tails */}
            <polygon
              points="-4,6 -20,44 -4,35"
              fill={COLORS.nekoRibbonDeep}
              stroke={COLORS.nekoInk}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <polygon
              points="4,6 20,44 4,35"
              fill={COLORS.nekoRibbonDeep}
              stroke={COLORS.nekoInk}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
            <circle
              cx={0}
              cy={0}
              r={9.5}
              fill={COLORS.nekoRibbon}
              stroke={COLORS.nekoInk}
              strokeWidth={4}
            />
          </g>

          {/* Pleated dark-navy / charcoal skirt */}
          <g>
            <path
              d="M 218 450 L 342 450 L 386 558 L 174 558 Z"
              fill="url(#nekoSkirtFill)"
              stroke={COLORS.nekoInk}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            {/* Pleat shadows */}
            <line x1={240} y1={454} x2={212} y2={556} stroke="#141624" strokeWidth={5} opacity={0.75} />
            <line x1={266} y1={454} x2={255} y2={556} stroke="#141624" strokeWidth={4.5} opacity={0.65} />
            <line x1={294} y1={454} x2={305} y2={556} stroke="#141624" strokeWidth={4.5} opacity={0.65} />
            <line x1={320} y1={454} x2={348} y2={556} stroke="#141624" strokeWidth={5} opacity={0.75} />
            {/* Crisp pink & cream hem trim */}
            <line x1={182} y1={536} x2={378} y2={536} stroke={COLORS.nekoSkirtTrim} strokeWidth={7} />
            <line x1={177} y1={548} x2={383} y2={548} stroke={COLORS.nekoSailorCream} strokeWidth={4} />
            {/* Fitted waistband */}
            <rect
              x={216}
              y={442}
              width={128}
              height={18}
              rx={5}
              fill={COLORS.nekoSkirtDark}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Slender Neck + Bell Choker Collar */}
          <rect
            x={262}
            y={266}
            width={36}
            height={32}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={4.5}
          />
          <rect
            x={252}
            y={278}
            width={56}
            height={14}
            rx={6}
            fill={COLORS.nekoSkirtDark}
            stroke={COLORS.nekoInk}
            strokeWidth={4}
          />
          <circle
            cx={280}
            cy={301}
            r={12.5}
            fill={COLORS.nekoBell}
            stroke={COLORS.nekoInk}
            strokeWidth={4.2}
          />
          <circle cx={275.5} cy={296.5} r={3.2} fill="#FFF8CC" />
          <line x1={270} y1={303} x2={290} y2={303} stroke={COLORS.nekoBellShade} strokeWidth={2.5} />
          <circle cx={280} cy={305} r={2.6} fill={COLORS.nekoInk} />

          {/* Soft Anime Cat-Girl Head & Prominent Ears */}
          <g transform={`translate(0, ${headShiftY}) rotate(${headRotateDeg}, 280, 266)`}>
            {/* Left Prominent Pointed Cat Ear */}
            <g transform={`rotate(${leftEarDeg}, 202, 102)`}>
              <path
                d="M 156 126 Q 150 54 176 -6 Q 226 32 256 96 Z"
                fill="url(#nekoHairGrad)"
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <path
                d="M 173 108 Q 170 60 186 18 Q 218 46 240 92 Z"
                fill="url(#nekoEarPink)"
              />
              {/* Soft inner cream ear tufts */}
              <path
                d="M 178 106 Q 186 72 200 88 Q 210 66 222 96"
                fill={COLORS.nekoEarTuft}
                stroke={COLORS.nekoEarTuft}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </g>

            {/* Right Prominent Pointed Cat Ear */}
            <g transform={`rotate(${rightEarDeg}, 358, 102)`}>
              <path
                d="M 404 126 Q 410 54 384 -6 Q 334 32 304 96 Z"
                fill="url(#nekoHairGrad)"
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <path
                d="M 387 108 Q 390 60 374 18 Q 342 46 320 92 Z"
                fill="url(#nekoEarPink)"
              />
              <path
                d="M 382 106 Q 374 72 360 88 Q 350 66 338 96"
                fill={COLORS.nekoEarTuft}
                stroke={COLORS.nekoEarTuft}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </g>

            {/* Rounded cute anime-R6 face silhouette with soft chin taper */}
            <path
              d="M 172 150 Q 172 80 280 80 Q 388 80 388 150 L 388 214 Q 388 258 326 270 Q 280 278 234 270 Q 172 258 172 214 Z"
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Soft jawline shading */}
            <path
              d="M 184 228 Q 280 264 376 228 Q 368 264 324 268 Q 280 274 236 268 Q 192 264 184 228 Z"
              fill={COLORS.nekoSkinShade}
              opacity={0.45}
            />

            {/* Soft cheek blush ovals */}
            <ellipse cx={206} cy={226} rx={29} ry={15} fill="url(#nekoCheekBlush)" />
            <ellipse cx={354} cy={226} rx={29} ry={15} fill="url(#nekoCheekBlush)" />
            <g
              stroke={COLORS.nekoBlush}
              strokeWidth={2.6}
              strokeLinecap="round"
              opacity={isScream ? 0.9 : 0.62}
            >
              <line x1={194} y1={230} x2={198} y2={222} />
              <line x1={205} y1={231} x2={209} y2={223} />
              <line x1={216} y1={230} x2={220} y2={222} />
              <line x1={340} y1={230} x2={344} y2={222} />
              <line x1={351} y1={231} x2={355} y2={223} />
              <line x1={362} y1={230} x2={366} y2={222} />
            </g>

            {/* Large expressive anime eyes */}
            <AnimeEye cx={230} cy={190} expression={expression} isLeft={true} />
            <AnimeEye cx={330} cy={190} expression={expression} isLeft={false} />

            {/* Expressive Eyebrows */}
            {isScream ? (
              <>
                <path
                  d="M 192 142 Q 224 142 256 160"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                <path
                  d="M 368 142 Q 336 142 304 160"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              </>
            ) : isHuss2 ? (
              <>
                <path
                  d="M 200 154 L 254 170"
                  stroke={COLORS.nekoInk}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                <path
                  d="M 360 154 L 306 170"
                  stroke={COLORS.nekoInk}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
              </>
            ) : isHuss1 ? (
              <>
                <path
                  d="M 204 157 Q 228 153 252 159"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.2}
                  strokeLinecap="round"
                />
                <path
                  d="M 356 155 Q 332 153 308 160"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.2}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <path
                  d="M 206 156 Q 228 151 250 156"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={4.4}
                  strokeLinecap="round"
                />
                <path
                  d="M 354 156 Q 332 151 310 156"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={4.4}
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Cute tiny pink nose */}
            <polygon points="275.5,213 284.5,213 280,219" fill="#FF79A2" />

            {/* Expression mouths */}
            {expression === 'idle' && (
              <path
                d="M 267 242 Q 280 241 293 242"
                fill="none"
                stroke={COLORS.nekoInk}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            )}
            {isHuss1 && (
              <g>
                {/* Slight side pout */}
                <path
                  d="M 262 243 Q 272 237 282 241 Q 290 238 296 240"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {/* Cute huff puff */}
                <path
                  d="M 366 208 C 378 197, 388 208, 378 218"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={5}
                  strokeLinecap="round"
                  opacity={0.92}
                />
              </g>
            )}
            {isHuss2 && (
              <g>
                {/* Crisp annoyed anime cat mouth (:3 grumpy frown) */}
                <path
                  d="M 258 242 Q 268 232 280 241 Q 292 232 302 242"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Tiny peeking fang */}
                <polygon points="292,238 298,237 296,245" fill="#FFFFFF" stroke={COLORS.nekoInk} strokeWidth={1.5} />
              </g>
            )}
            {isScream && (
              <g>
                {/* Wide roaring open fang mouth */}
                <path
                  d="M 232 229 Q 280 218 328 229 Q 334 268 280 270 Q 226 268 232 229 Z"
                  fill="#8A1835"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.5}
                  strokeLinejoin="round"
                />
                <ellipse cx={280} cy={258} rx={29} ry={10} fill="#FF7EA7" />
                <polygon points="242,229 258,228 250,248" fill="#FFFFFF" />
                <polygon points="302,228 318,229 310,248" fill="#FFFFFF" />
              </g>
            )}

            {/* Layered curved anime bangs framing the forehead */}
            <path
              d="M 158 176 Q 152 104 192 78 Q 230 56 280 56 Q 330 56 368 78 Q 408 104 402 176 Q 388 142 370 128 Q 368 152 356 162 Q 344 134 328 122 Q 320 148 306 164 Q 296 130 280 120 Q 264 130 254 164 Q 240 148 232 122 Q 216 134 204 162 Q 192 152 190 128 Q 172 142 158 176 Z"
              fill="url(#nekoHairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={6.5}
              strokeLinejoin="round"
            />
            {/* Soft wispy center strand highlight */}
            <path
              d="M 274 88 Q 272 118 280 146 Q 288 118 286 88"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.45}
            />

            {/* Hime / face-framing side locks curving gently inward past jawline */}
            <path
              d="M 160 138 Q 146 218 164 294 Q 174 306 184 296 Q 176 240 186 154 Z"
              fill="url(#nekoHairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            <path
              d="M 400 138 Q 414 218 396 294 Q 386 306 376 296 Q 384 240 374 154 Z"
              fill="url(#nekoHairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {/* Side lock sheen */}
            <path
              d="M 166 196 Q 162 232 169 262"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.55}
            />
            <path
              d="M 394 196 Q 398 232 391 262"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.55}
            />

            {/* Cel-shaded anime hair halo highlight arcs */}
            <path
              d="M 200 108 Q 236 89 270 96"
              fill="none"
              stroke={COLORS.nekoHairSheen}
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.86}
            />
            <path
              d="M 294 96 Q 328 89 360 108"
              fill="none"
              stroke={COLORS.nekoHairSheen}
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.86}
            />
            <circle cx={282} cy={97} r={5} fill={COLORS.nekoHairSheen} opacity={0.92} />

            {/* Cute ribbon hair clip on left bang */}
            <g transform="translate(202, 118) rotate(-20)">
              <polygon
                points="0,0 -17,-9 -15,9"
                fill={COLORS.nekoRibbon}
                stroke={COLORS.nekoInk}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <polygon
                points="0,0 17,-9 15,9"
                fill={COLORS.nekoRibbon}
                stroke={COLORS.nekoInk}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <circle
                cx={0}
                cy={0}
                r={4.5}
                fill="#FFFFFF"
                stroke={COLORS.nekoInk}
                strokeWidth={3}
              />
            </g>

            {/* Red anime anger vein mark on Beat 2 & Beat 3 */}
            {(isHuss2 || isScream) && (
              <g
                transform={`translate(${isScream ? 364 : 352}, ${isScream ? 114 : 118}) scale(${isScream ? 1.32 : 1.0})`}
                stroke="#FF3355"
                strokeWidth={7.5}
                strokeLinecap="round"
              >
                <path d="M -16 -6 L -6 -6 L -6 -16" fill="none" />
                <path d="M 16 -6 L 6 -6 L 6 -16" fill="none" />
                <path d="M -16 6 L -6 6 L -6 16" fill="none" />
                <path d="M 16 6 L 6 6 L 6 16" fill="none" />
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
