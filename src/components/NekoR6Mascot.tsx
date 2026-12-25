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
  const gradId = `irisGrad-${isLeft ? 'L' : 'R'}`;
  const isScream = expression === 'scream';
  const isHuss2 = expression === 'huss2';
  const isHuss1 = expression === 'huss1';

  if (isScream) {
    // Wide-eyed panicked glossy anime eyes
    return (
      <g>
        <ellipse
          cx={cx}
          cy={cy}
          rx={27}
          ry={30}
          fill="#FFFFFF"
          stroke={COLORS.nekoInk}
          strokeWidth={5.5}
        />
        {/* Iris ring shrunk for comedic panic */}
        <ellipse
          cx={cx + dir * 2}
          cy={cy + 2}
          rx={14}
          ry={16}
          fill={`url(#${gradId})`}
          stroke={COLORS.nekoInk}
          strokeWidth={2.5}
        />
        <circle cx={cx + dir * 2} cy={cy + 2} r={6} fill={COLORS.nekoInk} />
        {/* Crisp glossy catchlights */}
        <circle cx={cx - 4} cy={cy - 6} r={5.5} fill="#FFFFFF" />
        <circle cx={cx + 6} cy={cy + 9} r={2.5} fill="#FFFFFF" />
        {/* Bold curved upper lash */}
        <path
          d={`M ${cx - 29 * dir} ${cy - 6} Q ${cx} ${cy - 34} ${cx + 27 * dir} ${cy - 10}`}
          fill="none"
          stroke={COLORS.nekoInk}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
        {/* Winged lash flick */}
        <path
          d={`M ${cx - 26 * dir} ${cy - 8} L ${cx - 35 * dir} ${cy - 15}`}
          stroke={COLORS.nekoInk}
          strokeWidth={5}
          strokeLinecap="round"
        />
        {/* Lower lash tick */}
        <path
          d={`M ${cx - 10} ${cy + 30} Q ${cx} ${cy + 32} ${cx + 10} ${cy + 30}`}
          fill="none"
          stroke={COLORS.nekoInk}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      </g>
    );
  }

  // Large glossy anime eye with deadpan / annoyed / angry lid cut
  const lidY = isHuss2 ? cy - 7 : isHuss1 ? cy - 8 : cy - 10;
  const lidTilt = isHuss2 ? 8 : isHuss1 ? 3 : 0;
  const eyeRx = 24;
  const eyeRy = isHuss2 ? 23 : 25;

  return (
    <g>
      {/* Sclera */}
      <ellipse
        cx={cx}
        cy={cy + 2}
        rx={eyeRx}
        ry={eyeRy}
        fill="#FFFFFF"
        stroke={COLORS.nekoInk}
        strokeWidth={4}
      />
      {/* Glossy vertical-oval iris */}
      <ellipse
        cx={cx}
        cy={cy + 5}
        rx={17.5}
        ry={20.5}
        fill={`url(#${gradId})`}
      />
      {/* Deep upper pupil */}
      <ellipse
        cx={cx}
        cy={cy + 4}
        rx={8.5}
        ry={10.5}
        fill={COLORS.nekoInk}
      />
      {/* Bottom iris crescent glow */}
      <path
        d={`M ${cx - 11} ${cy + 16} Q ${cx} ${cy + 25} ${cx + 11} ${cy + 16}`}
        fill="none"
        stroke="#FFD6E8"
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.9}
      />
      {/* Big shiny anime highlights */}
      <ellipse
        cx={cx - 6}
        cy={cy - 1}
        rx={5.5}
        ry={6.5}
        fill="#FFFFFF"
        transform={`rotate(-18, ${cx - 6}, ${cy - 1})`}
      />
      <circle cx={cx + 7.5} cy={cy + 13} r={3} fill="#FFFFFF" opacity={0.95} />

      {/* Heavy deadpan/annoyed upper eyelid mask */}
      <path
        d={`M ${cx - eyeRx - 4} ${cy - eyeRy - 10} L ${cx + eyeRx + 4} ${cy - eyeRy - 10} L ${cx + eyeRx + 4} ${lidY + dir * lidTilt} L ${cx - eyeRx - 4} ${lidY - dir * lidTilt} Z`}
        fill={COLORS.nekoSkin}
      />

      {/* Thick expressive anime eyelash line + outer wing flick */}
      <path
        d={`M ${cx - (eyeRx + 2) * dir} ${lidY - lidTilt} Q ${cx} ${lidY - 3} ${cx + (eyeRx + 1) * dir} ${lidY + lidTilt}`}
        fill="none"
        stroke={COLORS.nekoInk}
        strokeWidth={isHuss2 ? 8 : 7}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - (eyeRx + 1) * dir} ${lidY - lidTilt} L ${cx - (eyeRx + 9) * dir} ${lidY - lidTilt - 6}`}
        stroke={COLORS.nekoInk}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx - (eyeRx - 2) * dir} ${lidY - lidTilt + 5} L ${cx - (eyeRx + 5) * dir} ${lidY - lidTilt + 2}`}
        stroke={COLORS.nekoInk}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
      {/* Subtle bottom rim */}
      <path
        d={`M ${cx - 12} ${cy + eyeRy + 2} Q ${cx} ${cy + eyeRy + 4} ${cx + 12} ${cy + eyeRy + 2}`}
        fill="none"
        stroke={COLORS.nekoInk}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.7}
      />
    </g>
  );
};

/**
 * Polished anime-inspired female Roblox R6 cat-girl mascot
 * with rigid hinged limbs for crisp pose-to-pose meme motion.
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
        <linearGradient id="irisGrad-L" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEyeTop} />
          <stop offset="55%" stopColor={COLORS.nekoEyeMid} />
          <stop offset="100%" stopColor={COLORS.nekoEyeBottom} />
        </linearGradient>
        <linearGradient id="irisGrad-R" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEyeTop} />
          <stop offset="55%" stopColor={COLORS.nekoEyeMid} />
          <stop offset="100%" stopColor={COLORS.nekoEyeBottom} />
        </linearGradient>
        <linearGradient id="earInnerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoEarInnerDeep} />
          <stop offset="100%" stopColor={COLORS.nekoEarInner} />
        </linearGradient>
        <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3550" />
          <stop offset="60%" stopColor={COLORS.nekoHair} />
          <stop offset="100%" stopColor={COLORS.nekoHairDark} />
        </linearGradient>
        <linearGradient id="hoodieGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC7DA" />
          <stop offset="100%" stopColor={COLORS.nekoHoodie} />
        </linearGradient>
        <linearGradient id="skirtGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={COLORS.nekoSkirt} />
          <stop offset="100%" stopColor={COLORS.nekoSkirtShade} />
        </linearGradient>
        <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={COLORS.nekoBlush} stopOpacity={isScream ? 0.8 : isHuss2 ? 0.65 : 0.48} />
          <stop offset="100%" stopColor={COLORS.nekoBlush} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground contact shadow */}
      <ellipse
        cx={280}
        cy={732}
        rx={isScream ? 168 : 138}
        ry={20}
        fill="rgba(22, 14, 24, 0.3)"
      />

      {/* Whole rig squash/stretch anchored at feet */}
      <g
        transform={`translate(280, 726) scale(${squashX}, ${squashY}) translate(-280, -726)`}
      >
        {/* Graceful curved fluffy cat tail behind body */}
        <g transform={`translate(0, ${breathY}) rotate(${tailSwayDeg}, 342, 488)`}>
          <path
            d={
              isScream
                ? 'M 338 486 C 420 450, 488 398, 492 310 C 495 270, 468 258, 460 282'
                : 'M 338 492 C 414 494, 462 454, 474 398 C 482 362, 460 338, 444 352'
            }
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <path
            d={
              isScream
                ? 'M 338 486 C 420 450, 488 398, 492 310 C 495 270, 468 258, 460 282'
                : 'M 338 492 C 414 494, 462 454, 474 398 C 482 362, 460 338, 444 352'
            }
            fill="none"
            stroke="url(#hairGrad)"
            strokeWidth={22}
            strokeLinecap="round"
          />
          {/* Cream-pink tail tip puff */}
          <path
            d={
              isScream
                ? 'M 489 322 C 495 280, 474 260, 460 282'
                : 'M 473 402 C 482 364, 460 338, 444 352'
            }
            fill="none"
            stroke={COLORS.nekoEarTuft}
            strokeWidth={19}
            strokeLinecap="round"
          />
        </g>

        {/* Left Leg (slim R6 block with thigh-high white sock + Mary Jane shoe) */}
        <g transform={`rotate(${leftLegDeg}, 238, 514)`}>
          <rect
            x={204}
            y={506}
            width={68}
            height={216}
            rx={10}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={6}
          />
          {/* Thigh-high white sock */}
          <rect
            x={207}
            y={580}
            width={62}
            height={110}
            fill={COLORS.nekoSock}
          />
          {/* Pink sock stripe trim */}
          <rect x={207} y={588} width={62} height={9} fill={COLORS.nekoSkirtTrim} />
          <rect x={207} y={602} width={62} height={5} fill={COLORS.nekoSkirtTrim} />
          {/* Outer ink line over sock edge */}
          <rect
            x={204}
            y={506}
            width={68}
            height={216}
            rx={10}
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={6}
          />
          {/* Mary Jane shoe */}
          <rect
            x={202}
            y={682}
            width={72}
            height={42}
            rx={10}
            fill={COLORS.nekoShoe}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect x={206} y={712} width={64} height={9} rx={3} fill={COLORS.nekoShoeAccent} />
          <rect x={209} y={688} width={58} height={7} rx={3} fill={COLORS.nekoShoeAccent} />
          <circle cx={260} cy={691} r={3.5} fill={COLORS.nekoBell} />
        </g>

        {/* Right Leg */}
        <g transform={`rotate(${rightLegDeg}, 322, 514)`}>
          <rect
            x={288}
            y={506}
            width={68}
            height={216}
            rx={10}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={6}
          />
          <rect
            x={291}
            y={580}
            width={62}
            height={110}
            fill={COLORS.nekoSock}
          />
          <rect x={291} y={588} width={62} height={9} fill={COLORS.nekoSkirtTrim} />
          <rect x={291} y={602} width={62} height={5} fill={COLORS.nekoSkirtTrim} />
          <rect
            x={288}
            y={506}
            width={68}
            height={216}
            rx={10}
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={6}
          />
          <rect
            x={286}
            y={682}
            width={72}
            height={42}
            rx={10}
            fill={COLORS.nekoShoe}
            stroke={COLORS.nekoInk}
            strokeWidth={5.5}
          />
          <rect x={290} y={712} width={64} height={9} rx={3} fill={COLORS.nekoShoeAccent} />
          <rect x={293} y={688} width={58} height={7} rx={3} fill={COLORS.nekoShoeAccent} />
          <circle cx={300} cy={691} r={3.5} fill={COLORS.nekoBell} />
        </g>

        {/* Upper body pivot at waist */}
        <g transform={`translate(0, ${breathY}) rotate(${torsoRotateDeg}, 280, 492)`}>
          {/* Long flowing back hair cascading behind torso */}
          <g transform={`rotate(${hairSwayDeg}, 280, 180)`}>
            <path
              d="M 164 150 Q 134 260 128 386 Q 126 456 154 504 L 182 478 L 200 518 L 242 496 L 280 514 L 318 496 L 360 518 L 378 478 L 406 504 Q 434 456 432 386 Q 426 260 396 150 Z"
              fill="url(#hairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Soft back hair sheen streaks */}
            <path
              d="M 164 250 Q 152 340 156 438"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.35}
            />
            <path
              d="M 396 250 Q 408 340 404 438"
              fill="none"
              stroke={COLORS.nekoHairHighlight}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.35}
            />
          </g>

          {/* Left Arm (slim feminine R6 sleeve + pastel cuff + dainty hand) */}
          <g transform={`rotate(${leftArmDeg}, 186, 306)`}>
            <rect
              x={124}
              y={290}
              width={66}
              height={196}
              rx={16}
              fill="url(#hoodieGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={6}
            />
            {/* Cuff shading & white lace stripe */}
            <rect x={127} y={422} width={60} height={18} fill={COLORS.nekoHoodieShade} />
            <rect x={127} y={432} width={60} height={9} fill={COLORS.nekoHoodieAccent} />
            {/* Hand */}
            <rect
              x={130}
              y={442}
              width={54}
              height={42}
              rx={12}
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Right Arm */}
          <g transform={`rotate(${rightArmDeg}, 374, 306)`}>
            <rect
              x={370}
              y={290}
              width={66}
              height={196}
              rx={16}
              fill="url(#hoodieGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={6}
            />
            <rect x={373} y={422} width={60} height={18} fill={COLORS.nekoHoodieShade} />
            <rect x={373} y={432} width={60} height={9} fill={COLORS.nekoHoodieAccent} />
            <rect
              x={376}
              y={442}
              width={54}
              height={42}
              rx={12}
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Feminine tapered torso block (cute cropped pastel hoodie + white blouse) */}
          <path
            d="M 196 290 L 364 290 L 352 462 L 208 462 Z"
            fill="url(#hoodieGrad)"
            stroke={COLORS.nekoInk}
            strokeWidth={6.5}
            strokeLinejoin="round"
          />
          {/* White blouse front panel */}
          <polygon
            points="242,293 318,293 310,458 250,458"
            fill={COLORS.nekoBlouse}
            stroke={COLORS.nekoInk}
            strokeWidth={4}
          />
          {/* Cute pastel chest bow */}
          <g transform="translate(280, 338)">
            <polygon
              points="0,0 -30,-16 -28,16"
              fill={COLORS.nekoSkirtTrim}
              stroke={COLORS.nekoInk}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <polygon
              points="0,0 30,-16 28,16"
              fill={COLORS.nekoSkirtTrim}
              stroke={COLORS.nekoInk}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <polygon
              points="-4,4 -18,34 -4,26"
              fill={COLORS.nekoHoodieShade}
              stroke={COLORS.nekoInk}
              strokeWidth={3.5}
            />
            <polygon
              points="4,4 18,34 4,26"
              fill={COLORS.nekoHoodieShade}
              stroke={COLORS.nekoInk}
              strokeWidth={3.5}
            />
            <circle
              cx={0}
              cy={0}
              r={9}
              fill="#FFFFFF"
              stroke={COLORS.nekoInk}
              strokeWidth={4}
            />
          </g>

          {/* Hoodie drawstrings */}
          <line x1={258} y1={314} x2={256} y2={382} stroke={COLORS.nekoBlouse} strokeWidth={4} strokeLinecap="round" />
          <line x1={302} y1={314} x2={304} y2={382} stroke={COLORS.nekoBlouse} strokeWidth={4} strokeLinecap="round" />

          {/* Fitted cropped hem accent */}
          <path
            d="M 206 446 L 354 446"
            stroke={COLORS.nekoHoodieShade}
            strokeWidth={8}
          />

          {/* Cute pleated skirt */}
          <g>
            <path
              d="M 204 454 L 356 454 L 392 552 L 168 552 Z"
              fill="url(#skirtGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={6.5}
              strokeLinejoin="round"
            />
            {/* Crisp pink hem stripe */}
            <path
              d="M 176 532 L 384 532"
              stroke={COLORS.nekoSkirtTrim}
              strokeWidth={8}
            />
            <path
              d="M 171 544 L 389 544"
              stroke="#FFFFFF"
              strokeWidth={4}
              opacity={0.9}
            />
            {/* Pleat lines */}
            <line x1={232} y1={456} x2={212} y2={550} stroke={COLORS.nekoInk} strokeWidth={4} opacity={0.55} />
            <line x1={264} y1={456} x2={256} y2={550} stroke={COLORS.nekoInk} strokeWidth={4} opacity={0.55} />
            <line x1={296} y1={456} x2={304} y2={550} stroke={COLORS.nekoInk} strokeWidth={4} opacity={0.55} />
            <line x1={328} y1={456} x2={348} y2={550} stroke={COLORS.nekoInk} strokeWidth={4} opacity={0.55} />
            {/* Waistband */}
            <rect
              x={204}
              y={446}
              width={152}
              height={18}
              rx={5}
              fill={COLORS.nekoChoker}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Neck & Bell Choker Collar */}
          <rect
            x={260}
            y={266}
            width={40}
            height={32}
            fill={COLORS.nekoSkin}
            stroke={COLORS.nekoInk}
            strokeWidth={5}
          />
          <rect
            x={252}
            y={278}
            width={56}
            height={16}
            rx={6}
            fill={COLORS.nekoChoker}
            stroke={COLORS.nekoInk}
            strokeWidth={4}
          />
          {/* Tiny golden cat bell */}
          <circle
            cx={280}
            cy={301}
            r={13}
            fill={COLORS.nekoBell}
            stroke={COLORS.nekoInk}
            strokeWidth={4.5}
          />
          <circle cx={275} cy={296} r={3.5} fill="#FFF7C2" />
          <line x1={270} y1={303} x2={290} y2={303} stroke={COLORS.nekoBellShade} strokeWidth={3} />
          <circle cx={280} cy={305} r={2.8} fill={COLORS.nekoInk} />

          {/* R6 Head Block & Expressive Anime Cat-Girl Face */}
          <g transform={`translate(0, ${headShiftY}) rotate(${headRotateDeg}, 280, 266)`}>
            {/* Left Sleek Cat Ear with inner pink & fluffy tuft */}
            <g transform={`rotate(${leftEarDeg}, 208, 102)`}>
              <path
                d="M 168 118 Q 166 56 184 10 Q 228 42 252 96 Z"
                fill="url(#hairGrad)"
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <path
                d="M 183 102 Q 182 60 192 28 Q 220 52 238 92 Z"
                fill="url(#earInnerGrad)"
              />
              {/* Soft inner ear fur tuft */}
              <path
                d="M 188 100 Q 194 74 206 86 Q 214 70 222 92"
                fill={COLORS.nekoEarTuft}
                stroke={COLORS.nekoEarTuft}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </g>

            {/* Right Sleek Cat Ear */}
            <g transform={`rotate(${rightEarDeg}, 352, 102)`}>
              <path
                d="M 392 118 Q 394 56 376 10 Q 332 42 308 96 Z"
                fill="url(#hairGrad)"
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <path
                d="M 377 102 Q 378 60 368 28 Q 340 52 322 92 Z"
                fill="url(#earInnerGrad)"
              />
              <path
                d="M 372 100 Q 366 74 354 86 Q 346 70 338 92"
                fill={COLORS.nekoEarTuft}
                stroke={COLORS.nekoEarTuft}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            </g>

            {/* Soft rounded-square R6 head silhouette */}
            <rect
              x={174}
              y={84}
              width={212}
              height={190}
              rx={44}
              fill={COLORS.nekoSkin}
              stroke={COLORS.nekoInk}
              strokeWidth={7.5}
            />
            {/* Soft chin shading */}
            <path
              d="M 186 232 Q 280 264 374 232 Q 370 268 332 268 L 228 268 Q 190 268 186 232 Z"
              fill={COLORS.nekoSkinShade}
              opacity={0.45}
            />

            {/* Soft anime cheek blush */}
            <ellipse cx={208} cy={222} rx={26} ry={14} fill="url(#blushGrad)" />
            <ellipse cx={352} cy={222} rx={26} ry={14} fill="url(#blushGrad)" />
            {/* Cute diagonal blush hash marks */}
            <g stroke={COLORS.nekoBlush} strokeWidth={2.8} strokeLinecap="round" opacity={isScream ? 0.95 : 0.65}>
              <line x1={196} y1={226} x2={200} y2={218} />
              <line x1={206} y1={227} x2={210} y2={219} />
              <line x1={216} y1={226} x2={220} y2={218} />
              <line x1={340} y1={226} x2={344} y2={218} />
              <line x1={350} y1={227} x2={354} y2={219} />
              <line x1={360} y1={226} x2={364} y2={218} />
            </g>

            {/* Expressive glossy anime eyes */}
            <AnimeEye cx={232} cy={190} expression={expression} isLeft={true} />
            <AnimeEye cx={328} cy={190} expression={expression} isLeft={false} />

            {/* Delicate Eyebrows */}
            {isScream ? (
              <>
                <path
                  d="M 196 146 Q 226 146 254 162"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                <path
                  d="M 364 146 Q 334 146 306 162"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              </>
            ) : isHuss2 ? (
              <>
                <path
                  d="M 204 156 L 254 170"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6.5}
                  strokeLinecap="round"
                />
                <path
                  d="M 356 156 L 306 170"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6.5}
                  strokeLinecap="round"
                />
              </>
            ) : isHuss1 ? (
              <>
                <path
                  d="M 206 158 Q 230 156 252 162"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
                <path
                  d="M 354 158 Q 330 156 308 162"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <path
                  d="M 208 158 Q 230 154 250 158"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
                <path
                  d="M 352 158 Q 330 154 310 158"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Tiny cute pink triangle nose */}
            <polygon points="275,212 285,212 280,218" fill="#FF7CA3" />

            {/* Clean deadpan -> annoyed -> angry -> wide fanged "HUSS!" mouth swaps */}
            {expression === 'idle' && (
              <path
                d="M 266 238 Q 280 237 294 238"
                fill="none"
                stroke={COLORS.nekoInk}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            )}
            {isHuss1 && (
              <>
                <path
                  d="M 262 238 Q 271 232 280 238 Q 289 232 298 238"
                  fill="none"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cute annoyed puff mark */}
                <path
                  d="M 366 206 C 378 196, 386 206, 378 214"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={5}
                  strokeLinecap="round"
                  opacity={0.9}
                />
              </>
            )}
            {isHuss2 && (
              <path
                d="M 254 242 L 266 231 L 280 241 L 294 231 L 306 242"
                fill="none"
                stroke={COLORS.nekoInk}
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {isScream && (
              <g>
                {/* Wide roaring cat mouth */}
                <path
                  d="M 234 228 Q 280 220 326 228 Q 332 264 280 266 Q 228 264 234 228 Z"
                  fill="#8C1834"
                  stroke={COLORS.nekoInk}
                  strokeWidth={5.5}
                  strokeLinejoin="round"
                />
                {/* Cute pink tongue */}
                <ellipse cx={280} cy={254} rx={28} ry={9.5} fill="#FF7EA5" />
                {/* Sharp cute anime fangs */}
                <polygon points="244,228 259,227 251,246" fill="#FFFFFF" />
                <polygon points="301,227 316,228 309,246" fill="#FFFFFF" />
              </g>
            )}

            {/* Soft anime bangs + crown hair */}
            <path
              d="M 164 166 Q 160 112 192 84 Q 230 62 280 62 Q 330 62 368 84 Q 400 112 396 166 Q 382 142 366 132 L 352 158 Q 340 132 324 128 L 306 162 Q 296 134 280 124 Q 264 134 254 162 L 236 128 Q 220 132 208 158 L 194 132 Q 178 142 164 166 Z"
              fill="url(#hairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={6.5}
              strokeLinejoin="round"
            />
            {/* Silky face-framing side locks */}
            <path
              d="M 166 146 Q 154 222 172 292 L 194 258 Q 182 214 190 156 Z"
              fill="url(#hairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            <path
              d="M 394 146 Q 406 222 388 292 L 366 258 Q 378 214 370 156 Z"
              fill="url(#hairGrad)"
              stroke={COLORS.nekoInk}
              strokeWidth={5.5}
              strokeLinejoin="round"
            />
            {/* Glossy anime hair halo highlight */}
            <path
              d="M 206 108 Q 240 94 270 100"
              fill="none"
              stroke={COLORS.nekoHairSheen}
              strokeWidth={9}
              strokeLinecap="round"
              opacity={0.78}
            />
            <path
              d="M 294 99 Q 324 94 354 108"
              fill="none"
              stroke={COLORS.nekoHairSheen}
              strokeWidth={9}
              strokeLinecap="round"
              opacity={0.78}
            />
            <circle cx={282} cy={100} r={4.5} fill={COLORS.nekoHairSheen} opacity={0.85} />

            {/* Cute pink ribbon hair clip on left bang */}
            <g transform="translate(204, 120) rotate(-18)">
              <polygon
                points="0,0 -16,-9 -14,9"
                fill={COLORS.nekoSkirtTrim}
                stroke={COLORS.nekoInk}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <polygon
                points="0,0 16,-9 14,9"
                fill={COLORS.nekoSkirtTrim}
                stroke={COLORS.nekoInk}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <circle cx={0} cy={0} r={4.5} fill="#FFFFFF" stroke={COLORS.nekoInk} strokeWidth={3} />
            </g>

            {/* Anger vein pop on Beat 2 & Scream */}
            {(isHuss2 || isScream) && (
              <g
                transform={`translate(${isScream ? 358 : 350}, ${isScream ? 116 : 122}) scale(${isScream ? 1.28 : 0.92})`}
                stroke="#FF3B5C"
                strokeWidth={7}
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
