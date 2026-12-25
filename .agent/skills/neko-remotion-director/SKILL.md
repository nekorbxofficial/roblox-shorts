---
name: neko-remotion-director
description: Rules for building and verifying 9:16 Neko Roblox meme shorts in Remotion.
---

# Neko Remotion Director

- Default format: 1080x1920, 30fps, 450 frames (15s), H.264 (`yuv420p`).
- Reuse existing mascot, font, and layout helpers in `src/` before creating new primitives.
- Motion style: stiff R6 pose-to-pose with short overshoot; avoid smooth cubic easing on punch beats.
- Safe zones: keep captions inside the middle-lower band and clear of face/ear regions.
- Audio: wire local SFX/TTS if present; otherwise keep silent markers and log them in the final note.
- Verification: always run `scripts/verify_reel.sh <output.mp4>` after rendering. Fix TypeScript, Remotion, or FFmpeg errors before finishing.
