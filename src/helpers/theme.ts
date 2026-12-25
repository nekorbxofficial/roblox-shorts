export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 450;

export const FONT_FAMILY =
  "'Liberation Sans', 'DejaVu Sans', 'Arial Black', Impact, sans-serif";

export const COLORS = {
  skyTop: '#7EC4FF',
  skyBottom: '#D6EEFF',
  skyTenseTop: '#4A5F8A',
  skyTenseBottom: '#8B9CB8',
  skyPunchTop: '#320C14',
  skyPunchBottom: '#8A1C26',
  baseplateTop: '#569A4B',
  baseplateStud: '#45833B',
  baseplateSide: '#37682F',
  baseplateTense: '#416944',
  baseplatePunch: '#2A181B',
  nekoFur: '#F5EFE6',
  nekoFurShade: '#DED4C6',
  nekoEarInner: '#F49FB3',
  nekoHair: '#332C2B',
  nekoHoodie: '#3B4254',
  nekoHoodieAccent: '#FF6B8A',
  nekoPants: '#232733',
  nekoInk: '#17151A',
  captionWhite: '#FFFFFF',
  captionAlert: '#FFE45E',
  captionPunch: '#FF3B4E',
  outline: '#0D0B10',
} as const;

/**
 * Vertical safe-zone bands for 1080x1920 shorts.
 * Keep captions inside CAPTION_BAND so face/ears (upper-middle) stay unobstructed.
 */
export const SAFE_ZONES = {
  faceEarMinY: 220,
  faceEarMaxY: 980,
  captionBandTop: 1290,
  captionBandHeight: 240,
  horizontalPadding: 72,
} as const;
