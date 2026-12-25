export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;
export const VIDEO_DURATION_FRAMES = 450;

export const FONT_FAMILY =
  "'Liberation Sans', 'DejaVu Sans', 'Arial Black', Impact, sans-serif";

export const COLORS = {
  skyTop: '#7EC8FF',
  skyBottom: '#EAF5FF',
  skyTenseTop: '#45487A',
  skyTenseBottom: '#9385B8',
  skyPunchTop: '#2E0919',
  skyPunchBottom: '#9B1B3B',
  baseplateTop: '#64B25E',
  baseplateStud: '#4E9447',
  baseplateSide: '#3E7A38',
  baseplateTense: '#415A56',
  baseplatePunch: '#27111C',
  // Pastel anime cat-girl palette
  nekoSkin: '#FFF2EC',
  nekoSkinShade: '#F6CFC2',
  nekoBlush: '#FF86AC',
  nekoHair: '#38253E',
  nekoHairMid: '#4C3354',
  nekoHairDark: '#211326',
  nekoHairHighlight: '#DDA8D8',
  nekoHairSheen: '#F8E1F6',
  nekoEarInner: '#FFA3BE',
  nekoEarInnerDeep: '#EF6894',
  nekoEarTuft: '#FFF7FB',
  nekoEyeTop: '#3E1A5C',
  nekoEyeMid: '#B34394',
  nekoEyeBottom: '#FFA0C4',
  // Pastel-pink & cream sailor neko outfit + dark navy/charcoal pleated skirt
  nekoSailorCream: '#FFF9F5',
  nekoSailorCreamShade: '#F2E3DC',
  nekoSailorPink: '#FFADC6',
  nekoSailorPinkDeep: '#EB7CA1',
  nekoRibbon: '#FF6B98',
  nekoRibbonDeep: '#D94877',
  nekoSkirt: '#282B42',
  nekoSkirtDark: '#1B1D2E',
  nekoSkirtTrim: '#FFA7C2',
  nekoBell: '#FFD95A',
  nekoBellShade: '#DE9F1E',
  nekoSock: '#FFF9FC',
  nekoSockStripe: '#282B42',
  nekoShoe: '#262133',
  nekoShoeAccent: '#FF98BA',
  nekoInk: '#1D1221',
  // Backwards-compatible aliases
  nekoHoodie: '#FFADC6',
  nekoHoodieShade: '#EB7CA1',
  nekoHoodieAccent: '#FFF9F5',
  nekoFur: '#FFF2EC',
  nekoFurShade: '#F6CFC2',
  nekoPants: '#282B42',
  captionWhite: '#FFFFFF',
  captionAlert: '#FFE45E',
  captionPunch: '#FF3B5C',
  outline: '#160D19',
} as const;

/**
 * Vertical safe-zone bands for 1080x1920 shorts.
 * Keep captions inside CAPTION_BAND so face/ears (upper-middle) stay unobstructed.
 */
export const SAFE_ZONES = {
  faceEarMinY: 190,
  faceEarMaxY: 980,
  captionBandTop: 1290,
  captionBandHeight: 240,
  horizontalPadding: 72,
} as const;
