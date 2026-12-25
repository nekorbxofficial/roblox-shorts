import React from 'react';
import {COLORS, FONT_FAMILY, SAFE_ZONES} from '../helpers/theme';

interface CaptionBandProps {
  text: string;
  color?: string;
  fontSize?: number;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  rotateDeg?: number;
  strokeWidth?: number;
  letterSpacing?: number;
}

/**
 * Renders meme captions strictly inside the middle-lower safe band,
 * keeping upper-middle face and ear regions completely unobstructed.
 */
export const CaptionBand: React.FC<CaptionBandProps> = ({
  text,
  color = COLORS.captionWhite,
  fontSize = 112,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
  rotateDeg = 0,
  strokeWidth = 10,
  letterSpacing,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONES.horizontalPadding,
        right: SAFE_ZONES.horizontalPadding,
        top: SAFE_ZONES.captionBandTop,
        height: SAFE_ZONES.captionBandHeight,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 900,
          fontSize,
          lineHeight: 1,
          letterSpacing: letterSpacing ?? (text === 'HUSS!' ? 6 : 2),
          color,
          WebkitTextStroke: `${strokeWidth}px ${COLORS.outline}`,
          paintOrder: 'stroke fill',
          textShadow: `0 8px 0 ${COLORS.outline}`,
          transform: `translate(${offsetX}px, ${offsetY}px) rotate(${rotateDeg}deg) scale(${scale})`,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {text}
      </div>
    </div>
  );
};
