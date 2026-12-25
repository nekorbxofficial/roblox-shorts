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
}

interface NekoR6MascotProps {
  pose: NekoR6Pose;
}

/**
 * Blocky Roblox R6 Neko mascot with rigid hinged limbs for pose-to-pose motion.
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
      {/* Ground contact shadow */}
      <ellipse
        cx={280}
        cy={732}
        rx={isScream ? 175 : 145}
        ry={22}
        fill="rgba(13, 11, 16, 0.34)"
      />

      {/* Whole rig squash/stretch anchored at feet */}
      <g transform={`translate(280, 726) scale(${squashX}, ${squashY}) translate(-280, -726)`}>
        {/* Legs */}
        <g transform={`rotate(${leftLegDeg}, 235, 506)`}>
          <rect
            x={192}
            y={506}
            width={84}
            height={216}
            rx={6}
            fill={COLORS.nekoPants}
            stroke={COLORS.nekoInk}
            strokeWidth={7}
          />
          <rect
            x={196}
            y={690}
            width={76}
            height={28}
            rx={3}
            fill="#141720"
          />
        </g>

        <g transform={`rotate(${rightLegDeg}, 325, 506)`}>
          <rect
            x={284}
            y={506}
            width={84}
            height={216}
            rx={6}
            fill={COLORS.nekoPants}
            stroke={COLORS.nekoInk}
            strokeWidth={7}
          />
          <rect
            x={288}
            y={690}
            width={76}
            height={28}
            rx={3}
            fill="#141720"
          />
        </g>

        {/* Upper body pivot at waist */}
        <g transform={`rotate(${torsoRotateDeg}, 280, 502)`}>
          {/* R6 Cat Tail */}
          <path
            d={
              isScream
                ? 'M 366 470 L 456 420 L 492 356'
                : 'M 366 476 L 444 456 L 474 416'
            }
            fill="none"
            stroke={COLORS.nekoInk}
            strokeWidth={34}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d={
              isScream
                ? 'M 366 470 L 456 420 L 492 356'
                : 'M 366 476 L 444 456 L 474 416'
            }
            fill="none"
            stroke={COLORS.nekoFur}
            strokeWidth={22}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />

          {/* Left Arm */}
          <g transform={`rotate(${leftArmDeg}, 168, 304)`}>
            <rect
              x={100}
              y={284}
              width={84}
              height={210}
              rx={8}
              fill={COLORS.nekoHoodie}
              stroke={COLORS.nekoInk}
              strokeWidth={7}
            />
            {/* Sleeve cuff */}
            <rect
              x={103}
              y={428}
              width={78}
              height={16}
              fill={COLORS.nekoHoodieAccent}
            />
            {/* Hand block */}
            <rect
              x={104}
              y={444}
              width={76}
              height={46}
              rx={4}
              fill={COLORS.nekoFur}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Right Arm */}
          <g transform={`rotate(${rightArmDeg}, 392, 304)`}>
            <rect
              x={376}
              y={284}
              width={84}
              height={210}
              rx={8}
              fill={COLORS.nekoHoodie}
              stroke={COLORS.nekoInk}
              strokeWidth={7}
            />
            <rect
              x={379}
              y={428}
              width={78}
              height={16}
              fill={COLORS.nekoHoodieAccent}
            />
            <rect
              x={380}
              y={444}
              width={76}
              height={46}
              rx={4}
              fill={COLORS.nekoFur}
              stroke={COLORS.nekoInk}
              strokeWidth={5}
            />
          </g>

          {/* Torso */}
          <rect
            x={190}
            y={282}
            width={180}
            height={222}
            rx={8}
            fill={COLORS.nekoHoodie}
            stroke={COLORS.nekoInk}
            strokeWidth={7}
          />
          {/* Hoodie zipper & accent stripe */}
          <line
            x1={280}
            y1={286}
            x2={280}
            y2={500}
            stroke={COLORS.nekoInk}
            strokeWidth={5}
          />
          <rect
            x={210}
            y={422}
            width={140}
            height={14}
            rx={3}
            fill={COLORS.nekoHoodieAccent}
          />
          {/* Collar / Bell */}
          <rect
            x={196}
            y={284}
            width={168}
            height={24}
            fill={COLORS.nekoHoodieAccent}
            stroke={COLORS.nekoInk}
            strokeWidth={5}
          />
          <circle
            cx={280}
            cy={314}
            r={16}
            fill="#FFD447"
            stroke={COLORS.nekoInk}
            strokeWidth={5}
          />
          <line
            x1={266}
            y1={314}
            x2={294}
            y2={314}
            stroke={COLORS.nekoInk}
            strokeWidth={4}
          />

          {/* R6 Block Head */}
          <g transform={`translate(0, ${headShiftY}) rotate(${headRotateDeg}, 280, 270)`}>
            {/* Left Cat Ear */}
            <g transform={`rotate(${leftEarDeg}, 206, 98)`}>
              <polygon
                points="178,108 186,18 248,96"
                fill={COLORS.nekoFur}
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="miter"
              />
              <polygon points="193,96 198,44 234,90" fill={COLORS.nekoEarInner} />
            </g>

            {/* Right Cat Ear */}
            <g transform={`rotate(${rightEarDeg}, 354, 98)`}>
              <polygon
                points="312,96 374,18 382,108"
                fill={COLORS.nekoFur}
                stroke={COLORS.nekoInk}
                strokeWidth={7}
                strokeLinejoin="miter"
              />
              <polygon points="326,90 362,44 367,96" fill={COLORS.nekoEarInner} />
            </g>

            {/* Classic rounded R6 head block */}
            <rect
              x={176}
              y={88}
              width={208}
              height={186}
              rx={34}
              fill={COLORS.nekoFur}
              stroke={COLORS.nekoInk}
              strokeWidth={8}
            />
            {/* Blocky face shading stripe */}
            <rect
              x={182}
              y={224}
              width={196}
              height={44}
              rx={22}
              fill={COLORS.nekoFurShade}
              opacity={0.45}
            />

            {/* Chunky Roblox neko bangs */}
            <path
              d="M 176 146 L 176 112 Q 176 86 210 86 L 350 86 Q 384 86 384 112 L 384 146 L 354 128 L 328 150 L 292 124 L 258 148 L 222 124 L 194 148 Z"
              fill={COLORS.nekoHair}
              stroke={COLORS.nekoInk}
              strokeWidth={6}
              strokeLinejoin="miter"
            />

            {/* Side Whiskers */}
            <g stroke={COLORS.nekoInk} strokeWidth={4.5} strokeLinecap="square">
              <line x1={188} y1={202} x2={156} y2={196} />
              <line x1={188} y1={216} x2={154} y2={220} />
              <line x1={372} y1={202} x2={404} y2={196} />
              <line x1={372} y1={216} x2={406} y2={220} />
            </g>

            {/* Eyes & Brows */}
            {isScream ? (
              <>
                {/* Angry wide meme eyes */}
                <circle
                  cx={236}
                  cy={182}
                  r={24}
                  fill="#FFFFFF"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6}
                />
                <circle
                  cx={324}
                  cy={182}
                  r={24}
                  fill="#FFFFFF"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6}
                />
                <circle cx={238} cy={184} r={7} fill={COLORS.nekoInk} />
                <circle cx={322} cy={184} r={7} fill={COLORS.nekoInk} />
                {/* Sharp V brows */}
                <line
                  x1={202}
                  y1={144}
                  x2={264}
                  y2={166}
                  stroke={COLORS.nekoInk}
                  strokeWidth={11}
                  strokeLinecap="square"
                />
                <line
                  x1={358}
                  y1={144}
                  x2={296}
                  y2={166}
                  stroke={COLORS.nekoInk}
                  strokeWidth={11}
                  strokeLinecap="square"
                />
                {/* Little cat nose */}
                <polygon points="274,202 286,202 280,210" fill="#FF6B8A" />
                {/* Wide roaring HUSS mouth with fangs */}
                <rect
                  x={226}
                  y={214}
                  width={108}
                  height={48}
                  rx={12}
                  fill="#8C1826"
                  stroke={COLORS.nekoInk}
                  strokeWidth={6}
                />
                <polygon points="238,217 254,217 246,236" fill="#FFFFFF" />
                <polygon points="306,217 322,217 314,236" fill="#FFFFFF" />
                <ellipse cx={280} cy={250} rx={30} ry={10} fill="#FF6B8A" />
              </>
            ) : (
              <>
                {/* Deadpan R6 half-lidded eyes */}
                <ellipse cx={236} cy={188} rx={15} ry={13} fill={COLORS.nekoInk} />
                <ellipse cx={324} cy={188} rx={15} ry={13} fill={COLORS.nekoInk} />
                {/* White deadpan specular pinprick */}
                <circle cx={231} cy={184} r={3.5} fill="#FFFFFF" />
                <circle cx={319} cy={184} r={3.5} fill="#FFFFFF" />
                {/* Flat lids / brows escalating per beat */}
                <line
                  x1={212}
                  y1={isHuss2 ? 168 : isHuss1 ? 172 : 174}
                  x2={262}
                  y2={isHuss2 ? 178 : 174}
                  stroke={COLORS.nekoInk}
                  strokeWidth={isHuss2 ? 9 : 7}
                  strokeLinecap="square"
                />
                <line
                  x1={348}
                  y1={isHuss2 ? 168 : isHuss1 ? 172 : 174}
                  x2={298}
                  y2={isHuss2 ? 178 : 174}
                  stroke={COLORS.nekoInk}
                  strokeWidth={isHuss2 ? 9 : 7}
                  strokeLinecap="square"
                />
                {/* Tiny nose */}
                <polygon points="275,204 285,204 280,210" fill="#FF6B8A" />
                {/* Mouth */}
                {expression === 'idle' && (
                  <line
                    x1={258}
                    y1={232}
                    x2={302}
                    y2={232}
                    stroke={COLORS.nekoInk}
                    strokeWidth={6}
                    strokeLinecap="square"
                  />
                )}
                {isHuss1 && (
                  <rect
                    x={262}
                    y={224}
                    width={36}
                    height={14}
                    rx={4}
                    fill="#3E1E24"
                    stroke={COLORS.nekoInk}
                    strokeWidth={5}
                  />
                )}
                {isHuss2 && (
                  <path
                    d="M 254 236 L 268 224 L 280 234 L 292 224 L 306 236"
                    fill="none"
                    stroke={COLORS.nekoInk}
                    strokeWidth={6.5}
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                )}
              </>
            )}

            {/* Anger vein pop on Beat 2 & Scream */}
            {(isHuss2 || isScream) && (
              <g
                transform={`translate(${isScream ? 344 : 338}, ${isScream ? 118 : 122}) scale(${isScream ? 1.35 : 0.9})`}
                stroke="#FF3B4E"
                strokeWidth={7}
                strokeLinecap="square"
              >
                <path d="M -18 -6 L -6 -6 L -6 -18" fill="none" />
                <path d="M 18 -6 L 6 -6 L 6 -18" fill="none" />
                <path d="M -18 6 L -6 6 L -6 18" fill="none" />
                <path d="M 18 6 L 6 6 L 6 18" fill="none" />
              </g>
            )}
          </g>
        </g>
      </g>
    </svg>
  );
};
