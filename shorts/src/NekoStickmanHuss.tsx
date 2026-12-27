import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { NekoStickman, Expression } from "./components/NekoStickman";
import CAPTIONS from "../public/captions.json";

// First 3 "Huss!" beats fall inside the video timeline
const HUSS_BEATS_MS = [8850, 10167, 11484, 19229, 20546, 21863];

// ---------- Scene 1: Neon Party (0 to 220 frames) ----------
const NeonPartyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flashing neon party background colors and strobe lights
  const hue = (frame * 8) % 360;

  // Sticking Neko Stickman in the center dancing (bouncing up and down)
  const bounce = Math.sin(frame * 0.4) * 25;
  const wiggle = Math.sin(frame * 0.3) * 6; // rotation angle

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 50%, hsl(${hue}, 80%, 20%), #050508 80%)`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Neon party background lights / disco elements */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `hsla(${(hue + 120) % 360}, 100%, 60%, 0.15)`,
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 150,
          right: 100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: `hsla(${(hue + 240) % 360}, 100%, 60%, 0.15)`,
          filter: "blur(80px)",
        }}
      />

      {/* Floating party particles / stars */}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = (i * 73) % 1080;
        const y = ((i * 137) + frame * (3 + (i % 4))) % 1920;
        const size = 6 + (i % 8);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: i % 2 === 0 ? "#FF6B9E" : "#fde047",
              boxShadow: "0 0 12px #fff",
              opacity: 0.8,
            }}
          />
        );
      })}

      {/* 4-5 bouncing gray silhouette stickmen in the background behind Neko */}
      {[
        { x: -320, y: 150, speed: 0.35, offset: 0, scale: 1.1 },
        { x: -180, y: 300, speed: 0.45, offset: 1.5, scale: 0.9 },
        { x: 200, y: 220, speed: 0.38, offset: 2.2, scale: 1.0 },
        { x: 340, y: 100, speed: 0.42, offset: 3.8, scale: 1.2 },
        { x: 0, y: 400, speed: 0.32, offset: 4.5, scale: 0.85 },
      ].map((npc, idx) => {
        const npcBounce = Math.sin(frame * npc.speed + npc.offset) * 20;
        const npcWiggle = Math.sin(frame * 0.25 + npc.offset) * 8;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              transform: `translate(${npc.x}px, ${npc.y}px) translateY(${npcBounce}px) rotate(${npcWiggle}deg)`,
              transformOrigin: "bottom center",
              opacity: 0.35,
              filter: "brightness(0.3) drop-shadow(0 0 10px rgba(255,255,255,0.2))",
            }}
          >
            <NekoStickman
              expression="deadpan"
              hasHeadband={false}
              hasApron={false}
              scale={npc.scale}
            />
          </div>
        );
      })}

      {/* Neko Stickman dancing in neon party */}
      <div
        style={{
          transform: `translateY(${bounce}px) rotate(${wiggle}deg)`,
          transformOrigin: "bottom center",
          zIndex: 2,
        }}
      >
        <NekoStickman
          expression="deadpan"
          hasHeadband={true}
          hasApron={false}
          scale={1.8}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 2: Spotlight Neko (220 to 440 frames) ----------
const SpotlightScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  // Word 'Me' starts at 6104ms. Let us calculate frame for 6104ms.
  const meFrame = Math.round((6104 / 1000) * fps);

  // Before 'Me' (e.g. while parties / drama is spoken), Neko is in dark background with no spotlight.
  // When 'Me' hits (or shortly after), spotlight turns on!
  const spotlightProgress = interpolate(frame, [meFrame - 5, meFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Expression: deadpan until 'Me', then lockedIn / shocked
  const expression: Expression = frame < meFrame ? "deadpan" : frame < meFrame + 30 ? "shocked" : "lockedIn";

  // Spotlight pulse scale and opacity
  const spotlightScale = 1 + Math.sin(frame * 0.2) * 0.05;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#030307",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Huge dramatic spotlight cone from top (fades in at 'Me') */}
      <div
        style={{
          position: "absolute",
          top: -300,
          left: "50%",
          transform: `translateX(-50%) scale(${spotlightScale})`,
          width: 900,
          height: 2200,
          background: "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,107,158,0.15) 50%, transparent 100%)",
          clipPath: "polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)",
          opacity: spotlightProgress,
          pointerEvents: "none",
        }}
      />

      {/* Floor glow */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          width: 500,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(255,107,158,0.5) 0%, transparent 70%)",
          opacity: spotlightProgress,
          filter: "blur(20px)",
        }}
      />

      {/* Neko Stickman in spotlight */}
      <div
        style={{
          transform: "scale(2.2)",
          filter: spotlightProgress > 0 ? "none" : "brightness(0.2)",
        }}
      >
        <NekoStickman
          expression={expression}
          hasApron={true}
          hasHeadband={true}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 3: Burger Slam with Camera Shake & Huss Beats (440 to 720 frames) ----------
const BurgerSlamScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Check if shaking on Huss beats
  const shakeFrames = HUSS_BEATS_MS.map((ms) => Math.round((ms / 1000) * fps));
  const isShaking = shakeFrames.some((f) => frame >= f && frame < f + 12);
  const shakeX = isShaking ? Math.sin(frame * 18) * 25 : 0;
  const shakeY = isShaking ? Math.cos(frame * 21) * 25 : 0;
  const zoom = isShaking ? 1.12 : 1;

  // Is expression huss during huss beats?
  const isHussBeat = shakeFrames.some((f) => frame >= f && frame < f + 25);
  const expression: Expression = isHussBeat ? "huss" : "lockedIn";

  // Squash and stretch animation for Neko and burger on every Huss beat
  const activeHussBeat = shakeFrames.find((f) => frame >= f && frame < f + 25);
  let slamScaleY = 1;
  let slamScaleX = 1;
  let slamOffsetY = 0;

  if (activeHussBeat !== undefined) {
    const elapsed = frame - activeHussBeat;
    // Slam down bounce
    const progress = elapsed / 25; // 0 to 1
    if (progress < 0.2) {
      // Slamming down
      slamScaleY = interpolate(progress, [0, 0.2], [1, 0.75]);
      slamScaleX = interpolate(progress, [0, 0.2], [1, 1.3]);
      slamOffsetY = 30;
    } else {
      // Spring bounce back
      const bounceProg = (progress - 0.2) / 0.8;
      slamScaleY = interpolate(Math.sin(bounceProg * Math.PI), [0, 1], [1, 1.25]);
      slamScaleX = interpolate(Math.sin(bounceProg * Math.PI), [0, 1], [1, 0.85]);
      slamOffsetY = interpolate(Math.sin(bounceProg * Math.PI), [0, 1], [0, -25]);
    }
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#120808",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transform: `translate(${shakeX}px, ${shakeY}px) scale(${zoom})`,
        transition: "transform 0.05s ease-out",
      }}
    >
      {/* Background fiery grill / kitchen vibes */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 80%, rgba(239, 68, 68, 0.25) 0%, transparent 70%)",
        }}
      />

      {/* Massive Burger Stack building up behind / around Neko with squash & stretch */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          transform: `scaleX(${slamScaleX}) scaleY(${slamScaleY}) translateY(${slamOffsetY}px)`,
          transformOrigin: "bottom center",
          filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.8))",
        }}
      >
        {/* Top Bun */}
        <div style={{ width: 380, height: 90, backgroundColor: "#d97706", borderRadius: "180px 180px 30px 30px", border: "6px solid #000" }} />
        {/* Lettuce */}
        <div style={{ width: 420, height: 35, backgroundColor: "#22c55e", borderRadius: 20, border: "6px solid #000" }} />
        {/* Tomato */}
        <div style={{ width: 400, height: 40, backgroundColor: "#ef4444", borderRadius: 20, border: "6px solid #000" }} />
        {/* Patty */}
        <div style={{ width: 420, height: 60, backgroundColor: "#7f3d00", borderRadius: 25, border: "6px solid #000" }} />
        {/* Cheese */}
        <div style={{ width: 440, height: 30, backgroundColor: "#facc15", borderRadius: 15, border: "6px solid #000", transform: "rotate(3deg)" }} />
        {/* Bottom Bun */}
        <div style={{ width: 400, height: 80, backgroundColor: "#d97706", borderRadius: "30px 30px 150px 150px", border: "6px solid #000" }} />
      </div>

      {/* Neko Stickman slamming burgers / cooking like a boss */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          transform: `translateY(-100px) scale(2.2) scaleX(${slamScaleX}) scaleY(${slamScaleY})`,
          transformOrigin: "bottom center",
        }}
      >
        <NekoStickman
          expression={expression}
          hasApron={true}
          hasHeadband={true}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Captions Overlay (Yellow & Red on Huss) ----------
const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  const active = CAPTIONS.find((c) => timeMs >= c.start && timeMs < c.end);
  if (!active) return null;

  const isHuss = active.word.toLowerCase() === "huss";
  const pop = 1 + Math.sin(frame * 0.6) * 0.1;

  return (
    <div
      style={{
        position: "absolute",
        top: "22%",
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        fontSize: 84,
        fontWeight: 900,
        lineHeight: 1.1,
        textTransform: "uppercase",
        transform: `scale(${pop})`,
        color: isHuss ? "#ef4444" : "#fde047",
        WebkitTextStroke: isHuss ? "6px #7f1d1d" : "6px #713f12",
        textShadow: isHuss
          ? "0 10px 0 #000000, 0 16px 36px rgba(239,68,68,0.8)"
          : "0 10px 0 #000000, 0 16px 36px rgba(0,0,0,0.9)",
        zIndex: 10,
      }}
    >
      {active.word}
    </div>
  );
};

// ---------- Main Composition: NekoStickmanHuss ----------
export const NekoStickmanHuss: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene durations / frame mappings based on voiceover & captions (Total ~ 24s = 720 frames at 30fps)
  // Scene 1: Neon Party (0 - 220)
  // Scene 2: Spotlight Neko (220 - 440)
  // Scene 3: Burger Slam (440 - 720)
  const scene = frame < 220 ? 1 : frame < 440 ? 2 : 3;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050508",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Audio Tracks */}
      <Audio src={staticFile("voiceover.mp3")} />
      <Audio src={staticFile("party.wav")} volume={0.8} />

      {/* Huss sound effects on beats */}
      {HUSS_BEATS_MS.map((ms, i) => (
        <Sequence key={i} from={Math.round((ms / 1000) * fps)}>
          <Audio src={staticFile("huss.wav")} volume={1.0} />
        </Sequence>
      ))}

      {/* Scene Render */}
      {scene === 1 && <NeonPartyScene />}
      {scene === 2 && <SpotlightScene />}
      {scene === 3 && <BurgerSlamScene />}

      {/* Captions Overlay */}
      <CaptionsOverlay />
    </AbsoluteFill>
  );
};
