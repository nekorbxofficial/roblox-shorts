import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type SceneData = {
  badge: string;
  headline: string;
  subtext: string;
  accent: string;
  duration: number;
};

const SCENES: SceneData[] = [
  {
    badge: "POV: ROBLOX AT 2 AM",
    headline: '"Just one more obby stage."',
    subtext: "Famous last words.",
    accent: "#ff4d8d",
    duration: 80,
  },
  {
    badge: "47 MINUTES LATER",
    headline: "Fell on the final jump.",
    subtext: "Keyboard survived. Barely.",
    accent: "#38bdf8",
    duration: 80,
  },
  {
    badge: "THE REALIZATION",
    headline: "Rejoins immediately.",
    subtext: "Follow for more chaos.",
    accent: "#a855f7",
    duration: 80,
  },
];

const MascotBadge: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
    <polygon points="30,68 42,20 72,50" fill={accent} />
    <polygon points="130,68 118,20 88,50" fill={accent} />
    <polygon points="40,60 47,33 65,50" fill="#181825" />
    <polygon points="120,60 113,33 95,50" fill="#181825" />
    <rect
      x="24"
      y="46"
      width="112"
      height="92"
      rx="28"
      fill="#181825"
      stroke={accent}
      strokeWidth="6"
    />
    <circle cx="58" cy="88" r="10" fill="#ffffff" />
    <circle cx="102" cy="88" r="10" fill="#ffffff" />
    <circle cx="60" cy="86" r="4" fill={accent} />
    <circle cx="104" cy="86" r="4" fill={accent} />
    <path
      d="M68 112 Q80 124 92 112"
      stroke="#ffffff"
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const SceneCard: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const subOpacity = interpolate(frame, [12, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(
    frame,
    [scene.duration - 10, scene.duration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 72px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          transform: `scale(${pop})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 36,
          textAlign: "center",
        }}
      >
        <MascotBadge accent={scene.accent} />

        <div
          style={{
            backgroundColor: scene.accent,
            color: "#0b0b12",
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 3,
            padding: "14px 32px",
            borderRadius: 16,
          }}
        >
          {scene.badge}
        </div>

        <div
          style={{
            color: "#ffffff",
            fontSize: 82,
            fontWeight: 900,
            lineHeight: 1.1,
            textShadow: "0 10px 30px rgba(0,0,0,0.65)",
          }}
        >
          {scene.headline}
        </div>

        <div
          style={{
            opacity: subOpacity,
            color: "#cbd5e1",
            fontSize: 44,
            fontWeight: 600,
          }}
        >
          {scene.subtext}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ShortVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const gridShift = (frame * 2) % 80;
  const progress = (frame / durationInFrames) * 100;

  let startFrame = 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f0f1a",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.06) 2px, transparent 2px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${gridShift}px ${gridShift}px`,
        }}
      />

      {SCENES.map((scene, index) => {
        const from = startFrame;
        startFrame += scene.duration;
        return (
          <Sequence key={index} from={from} durationInFrames={scene.duration}>
            <SceneCard scene={scene} />
          </Sequence>
        );
      })}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 14,
          width: `${progress}%`,
          backgroundColor: "#ff4d8d",
        }}
      />
    </AbsoluteFill>
  );
};
