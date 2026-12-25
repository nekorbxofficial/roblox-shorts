export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 450;

export const FONT_FAMILY =
  "'Liberation Sans', 'DejaVu Sans', 'Arial Black', Impact, sans-serif";

export const COLORS = {
  skyTop: '#7CC6FF',
  skyBottom: '#E6F4FF',
  skyTenseTop: '#4A4E82',
  skyTenseBottom: '#9A8FB8',
  skyPunchTop: '#330B1A',
  skyPunchBottom: '#9B1F3A',
  baseplateTop: '#63B05B',
  baseplateStud: '#4E9447',
  baseplateSide: '#3E7A38',
  baseplateTense: '#456157',
  baseplatePunch: '#2A141E',
  // Pastel anime cat-girl palette
  nekoSkin: '#FFF1EA',
  nekoSkinShade: '#F6CFC1',
  nekoBlush: '#FF8FB3',
  nekoHair: '#3A2B3D',
  nekoHairDark: '#261A29',
  nekoHairHighlight: '#D4A5CC',
  nekoHairSheen: '#F2D8EE',
  nekoEarInner: '#FF9BB9',
  nekoEarInnerDeep: '#F26B97',
  nekoEarTuft: '#FFF7FA',
  nekoEyeTop: '#4D2263',
  nekoEyeMid: '#B84C96',
  nekoEyeBottom: '#FF9EC2',
  nekoBlouse: '#FFF9FC',
  nekoHoodie: '#FFB3CB',
  nekoHoodieShade: '#F08CAF',
  nekoHoodieAccent: '#FFFFFF',
  nekoSkirt: '#48344E',
  nekoSkirtShade: '#312136',
  nekoSkirtTrim: '#FF98BA',
  nekoChoker: '#2B1F2E',
  nekoBell: '#FFD859',
  nekoBellShade: '#E0AC28',
  nekoSock: '#FFF8FB',
  nekoShoe: '#2B1F2E',
  nekoShoeAccent: '#FF98BA',
  nekoInk: '#1E1420',
  // Legacy aliases kept for helper compatibility
  nekoFur: '#FFF1EA',
  nekoFurShade: '#F6CFC1',
  nekoPants: '#48344E',
  captionWhite: '#FFFFFF',
  captionAlert: '#FFE45E',
  captionPunch: '#FF3B5C',
  outline: '#160E18',
} as const;

/**
 * Vertical safe-zone bands for 1080x1920 shorts.
 * Keep captions inside CAPTION_BAND so face/ears (upper-middle) stay unobstructed.
 */
export const SAFE_ZONES = {
  faceEarMinY: 200,
  faceEarMaxY: 980,
  captionBandTop: 1290,
  captionBandHeight: 240,
  horizontalPadding: 72,
} as const;
