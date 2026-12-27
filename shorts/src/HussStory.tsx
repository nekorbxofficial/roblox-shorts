import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HAS_VOICE } from "./audioConfig";

type Mood = "sneak" | "sparkle" | "shock" | "panic" | "dizzy";

const NekoMascot: React.FC<{
  mood: Mood;
  accent: string;
  scale?: number;
}> = ({ mood, accent, scale = 1 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.22) * (mood === "panic" ? 14 : 6);
  const earWiggle = Math.sin(frame * 0.35) * (mood === "panic" ? 8 : 3);
  const blink = mood === "sneak" && frame % 55 > 51;

  return (
    <div
      style={{
        transform: `translateY(${bob}px) scale(${scale})`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg width="310" height="310" viewBox="0 0 300 300" fill="none">
        <circle cx="150" cy="155" r="118" fill={accent} opacity="0.16" />
        <path
          d="M72 285 C76 220 105 205 150 205 C195 205 224 220 228 285 Z"
          fill="#1b182b"
          stroke={accent}
          strokeWidth="6"
        />
        <path d="M126 210 L126 255 M174 210 L174 255" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
        <g transform={`rotate(${-earWiggle} 95 95)`}>
          <polygon points="62,122 72,34 128,84" fill="#231f38" stroke={accent} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="78,105 84,56 116,86" fill={accent} opacity="0.85" />
        </g>
        <g transform={`rotate(${earWiggle} 205 95)`}>
          <polygon points="238,122 228,34 172,84" fill="#231f38" stroke={accent} strokeWidth="6" strokeLinejoin="round" />
          <polygon points="222,105 216,56 184,86" fill={accent} opacity="0.85" />
        </g>
        <rect x="68" y="74" width="164" height="146" rx="44" fill="#ffe4d6" stroke="#1b182b" strokeWidth="6" />
        <path
          d="M66 124 C66 76 104 64 150 64 C196 64 234 76 234 124 C218 100 198 96 182 118 C166 94 146 92 128 118 C110 96 86 102 66 124 Z"
          fill="#2b2247"
          stroke="#1b182b"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <ellipse cx="98" cy="166" rx="12" ry="6" fill="#ff6b9d" opacity="0.45" />
        <ellipse cx="202" cy="166" rx="12" ry="6" fill="#ff6b9d" opacity="0.45" />
        {mood === "sneak" && !blink && (
          <>
            <ellipse cx="116" cy="148" rx="14" ry="16" fill="#181526" />
            <ellipse cx="184" cy="148" rx="14" ry="16" fill="#181526" />
            <circle cx="121" cy="143" r="5" fill={accent} />
            <circle cx="189" cy="143" r="5" fill={accent} />
            <circle cx="112" cy="140" r="3" fill="#ffffff" />
            <circle cx="180" cy="140" r="3" fill="#ffffff" />
          </>
        )}
        {mood === "sneak" && blink && (
          <>
            <path d="M102 150 Q116 142 130 150" stroke="#181526" strokeWidth="6" strokeLinecap="round" />
            <path d="M170 150 Q184 142 198 150" stroke="#181526" strokeWidth="6" strokeLinecap="round" />
          </>
        )}
        {mood === "sparkle" && (
          <>
            <circle cx="116" cy="148" r="17" fill="#181526" />
            <circle cx="184" cy="148" r="17" fill="#181526" />
            <polygon points="116,134 120,144 130,148 120,152 116,162 112,152 102,148 112,144" fill="#fde047" />
            <polygon points="184,134 188,144 198,148 188,152 184,162 180,152 170,148 180,144" fill="#fde047" />
          </>
        )}
        {(mood === "shock" || mood === "panic") && (
          <>
            <circle cx="116" cy="148" r="20" fill="#ffffff" stroke="#181526" strokeWidth="5" />
            <circle cx="184" cy="148" r="20" fill="#ffffff" stroke="#181526" strokeWidth="5" />
            <circle cx="116" cy="148" r="5" fill="#181526" />
            <circle cx="184" cy="148" r="5" fill="#181526" />
            <path d="M214 116 C214 116 226 132 226 140 C226 147 221 152 214 152 C207 152 202 147 202 140 C202 132 214 116 214 116 Z" fill="#38bdf8" />
          </>
        )}
        {mood === "dizzy" && (
          <>
            <path d="M104 138 L128 158 M128 138 L104 158" stroke="#181526" strokeWidth="6" strokeLinecap="round" />
            <path d="M172 138 L196 158 M196 138 L172 158" stroke="#181526" strokeWidth="6" strokeLinecap="round" />
          </>
        )}
        {mood === "sneak" && (
          <>
            <circle cx="150" cy="182" r="7" fill="#181526" />
            <rect x="143" y="168" width="14" height="44" rx="7" fill="#ffe4d6" stroke="#181526" strokeWidth="4" />
          </>
        )}
        {mood === "sparkle" && (
          <path d="M134 176 Q150 194 166 176" stroke="#181526" strokeWidth="6" strokeLinecap="round" fill="none" />
        )}
        {mood === "shock" && (
          <rect x="132" y="176" width="36" height="16" rx="8" fill="#181526" />
        )}
        {mood === "panic" && (
          <ellipse cx="150" cy="184" rx="20" ry="16" fill="#ef4444" stroke="#181526" strokeWidth="5" />
        )}
        {mood === "dizzy" && (
          <path d="M132 184 Q141 174 150 184 T168 184" stroke="#181526" strokeWidth="5" strokeLinecap="round" fill="none" />
        )}
      </svg>
    </div>
  );
};

const CaptionBox: React.FC<{
  topTag?: string;
  main: string;
  accent: string;
  sub?: string;
}> = ({ topTag, main, accent, sub }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 220 } });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 370,
        left: 70,
        right: 70,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        textAlign: "center",
        transform: `scale(${pop})`,
      }}
    >
      {topTag && (
        <div
          style={{
            backgroundColor: accent,
            color: "#090910",
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 2.5,
            padding: "10px 26px",
            borderRadius: 14,
          }}
        >
          {topTag}
        </div>
      )}
      <div
        style={{
          color: "#ffffff",
          fontSize: 74,
          fontWeight: 900,
          lineHeight: 1.08,
          textTransform: "uppercase",
          textShadow: "0 8px 0 rgba(0,0,0,0.85), 0 14px 32px rgba(0,0,0,0.8)",
        }}
      >
        {main}
      </div>
      {sub && (
        <div
          style={{
            color: "#e2e8f0",
            fontSize: 38,
            fontWeight: 700,
            backgroundColor: "rgba(15,15,26,0.75)",
            padding: "10px 24px",
            borderRadius: 12,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

const HussBeatScene: React.FC<{
  stepLabel: string;
  dbText: string;
  accent: string;
  zoomStart: number;
}> = ({ stepLabel, dbText, accent, zoomStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const punch = spring({ frame, fps, config: { damping: 10, stiffness: 260 } });
  const slowZoom = interpolate(frame, [0, 40], [zoomStart, zoomStart + 0.14], {
    extrapolateRight: "clamp",
  });
  const flash = interpolate(frame, [0, 8], [0.45, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ backgroundColor: accent, opacity: flash }} />
      <div
        style={{
          transform: `scale(${slowZoom})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginBottom: 240,
          gap: 20,
        }}
      >
        <div
          style={{
            transform: `scale(${punch})`,
            fontSize: 136,
            fontWeight: 900,
            color: accent,
            letterSpacing: 6,
            textShadow: "0 10px 30px rgba(0,0,0,0.9)",
          }}
        >
          HUSS.
        </div>
        <NekoMascot mood="sneak" accent={accent} scale={1.15} />
      </div>
      <CaptionBox topTag={dbText} main={stepLabel} accent={accent} />
    </AbsoluteFill>
  );
};

export const HussStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = (frame / durationInFrames) * 100;
  const gridShift = (frame * 2.5) % 80;
  const dbValue = Math.round(
    interpolate(
      frame,
      [0, 95, 185, 225, 265, 305, 315],
      [14, 28, 42, 58, 72, 84, 999],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    )
  );
  const meterPct = Math.min(100, (dbValue / 100) * 100);
  const meterColor =
    dbValue >= 90 ? "#ef4444" : dbValue >= 65 ? "#f59e0b" : dbValue >= 45 ? "#38bdf8" : "#22c55e";

  const isChaos = frame >= 400 && frame < 485;
  const shakeX = isChaos ? Math.sin(frame * 2.9) * 16 : 0;
  const shakeY = isChaos ? Math.cos(frame * 3.4) * 12 : 0;
  const sirenFlash = isChaos ? (Math.floor(frame / 5) % 2 === 0 ? "#ef4444" : "#2563eb") : "transparent";
  const laserY = 480 + Math.sin(frame * 0.08) * 180;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090914",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <Sequence from={0}><Audio src={staticFile("sfx-tick.wav")} volume={0.65} /></Sequence>
      <Sequence from={18}><Audio src={staticFile("sfx-tick.wav")} volume={0.75} /></Sequence>
      <Sequence from={36}><Audio src={staticFile("sfx-tick.wav")} volume={0.85} /></Sequence>
      <Sequence from={185}><Audio src={staticFile("sfx-tick.wav")} volume={0.8} /></Sequence>
      <Sequence from={225}><Audio src={staticFile("sfx-tick.wav")} volume={0.9} /></Sequence>
      <Sequence from={265}><Audio src={staticFile("sfx-tick.wav")} volume={1.0} /></Sequence>
      <Sequence from={308}><Audio src={staticFile("sfx-ping.wav")} volume={1.0} /></Sequence>
      <Sequence from={400}><Audio src={staticFile("sfx-alarm.wav")} volume={0.75} /></Sequence>
      <Sequence from={485}><Audio src={staticFile("sfx-whoosh.wav")} volume={0.9} /></Sequence>

      {HAS_VOICE && (
        <>
          <Sequence from={2}><Audio src={staticFile("v1.mp3")} volume={1.0} /></Sequence>
          <Sequence from={98}><Audio src={staticFile("v2.mp3")} volume={1.0} /></Sequence>
          <Sequence from={187}><Audio src={staticFile("v3a.mp3")} volume={1.0} /></Sequence>
          <Sequence from={227}><Audio src={staticFile("v3b.mp3")} volume={1.0} /></Sequence>
          <Sequence from={267}><Audio src={staticFile("v3c.mp3")} volume={1.0} /></Sequence>
          <Sequence from={318}><Audio src={staticFile("v4.mp3")} volume={1.0} /></Sequence>
          <Sequence from={404}><Audio src={staticFile("v5.mp3")} volume={1.0} /></Sequence>
          <Sequence from={490}><Audio src={staticFile("v6.mp3")} volume={1.0} /></Sequence>
        </>
      )}

      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.10) 2px, transparent 2px), linear-gradient(90deg, rgba(168,85,247,0.10) 2px, transparent 2px)",
            backgroundSize: "80px 80px",
            backgroundPosition: `${gridShift}px ${gridShift}px`,
          }}
        />
        {frame < 308 && (
          <div
            style={{
              position: "absolute",
              top: laserY,
              left: -80,
              right: -80,
              height: 6,
              backgroundColor: "#ff2e63",
              boxShadow: "0 0 28px 8px rgba(255,46,99,0.7)",
              transform: "rotate(-6deg)",
            }}
          />
        )}
        {isChaos && (
          <AbsoluteFill style={{ backgroundColor: sirenFlash, opacity: 0.24 }} />
        )}
        <Sequence from={0} durationInFrames={95}>
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <div style={{ marginBottom: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  fontSize: 88,
                  fontWeight: 900,
                  color: "#ff4d8d",
                  letterSpacing: 4,
                  textShadow: "0 8px 25px rgba(255,77,141,0.5)",
                }}
              >
                {frame < 18 ? "HUSH." : frame < 36 ? "HUSH. HUSH." : "HUSH. HUSH. HUSH."}
              </div>
              <NekoMascot mood="sneak" accent="#ff4d8d" scale={1.2} />
            </div>
            <CaptionBox topTag="3:00 AM • ADMIN VAULT" main="DON'T MAKE A SOUND." accent="#ff4d8d" sub="@itsnekorbx" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={95} durationInFrames={90}>
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <div style={{ marginBottom: 270, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
              <div
                style={{
                  background: "linear-gradient(135deg, #facc15, #f59e0b)",
                  color: "#111827",
                  padding: "22px 46px",
                  borderRadius: 26,
                  fontSize: 54,
                  fontWeight: 900,
                  boxShadow: "0 0 60px rgba(250,204,21,0.65)",
                  border: "6px solid #fef08a",
                }}
              >
                R$ 1,000,000
              </div>
              <NekoMascot mood="sparkle" accent="#facc15" scale={1.15} />
              <div
                style={{
                  backgroundColor: "rgba(30,41,59,0.9)",
                  border: "3px solid #64748b",
                  color: "#94a3b8",
                  padding: "10px 26px",
                  borderRadius: 14,
                  fontSize: 32,
                  fontWeight: 800,
                }}
              >
                ADMIN GUARD: SLEEPING (Zzz...)
              </div>
            </div>
            <CaptionBox topTag="THE MISSION" main="ZERO MISTAKES." accent="#facc15" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={185} durationInFrames={40}>
          <HussBeatScene stepLabel="DODGE THE LASER" dbText="STEP 1/3 • QUIET" accent="#38bdf8" zoomStart={1.0} />
        </Sequence>
        <Sequence from={225} durationInFrames={40}>
          <HussBeatScene stepLabel="CRACK THE VAULT" dbText="STEP 2/3 • CAREFUL" accent="#a855f7" zoomStart={1.06} />
        </Sequence>
        <Sequence from={265} durationInFrames={40}>
          <HussBeatScene stepLabel="ALMOST GOT IT..." dbText="STEP 3/3 • HOLD BREATH" accent="#f59e0b" zoomStart={1.12} />
        </Sequence>

        <Sequence from={305} durationInFrames={95}>
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <AbsoluteFill
              style={{
                backgroundColor: "#ffffff",
                opacity: interpolate(frame - 305, [0, 8], [0.9, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 290,
                left: 64,
                right: 64,
                backgroundColor: "#ffffff",
                borderRadius: 30,
                padding: "32px 36px",
                boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
                border: "8px solid #ef4444",
                transform: `scale(${spring({
                  frame: Math.max(0, frame - 308),
                  fps: 30,
                  config: { damping: 10, stiffness: 250 },
                })})`,
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, color: "#ef4444", letterSpacing: 2 }}>
                ROBLOX CHAT • MAX VOLUME
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#0f172a", marginTop: 8 }}>
                BestFriend99 joined your server!
              </div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#1e293b", marginTop: 14, lineHeight: 1.15 }}>
                &quot;BRO ARE YOU STEALING FROM THE ADMIN VAULT?!&quot;
              </div>
            </div>
            <div style={{ marginTop: 220 }}>
              <NekoMascot mood="shock" accent="#ef4444" scale={1.15} />
            </div>
            <CaptionBox topTag="STEALTH: 0%" main="BRO REALLY TYPED THAT." accent="#ef4444" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={400} durationInFrames={85}>
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
            <div style={{ marginBottom: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  backgroundColor: "#ef4444",
                  color: "#ffffff",
                  fontSize: 46,
                  fontWeight: 900,
                  padding: "14px 36px",
                  borderRadius: 16,
                  letterSpacing: 3,
                }}
              >
                !!! BAN HAMMER INCOMING !!!
              </div>
              <div
                style={{
                  transform: `translateX(${Math.sin((frame - 400) * 0.6) * 45}px) rotate(${Math.sin((frame - 400) * 0.8) * 10}deg)`,
                }}
              >
                <NekoMascot mood="panic" accent="#ef4444" scale={1.25} />
              </div>
            </div>
            <CaptionBox topTag="ALARM TRIGGERED" main="RUN! RUN! RUN!" accent="#ef4444" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={485} durationInFrames={55}>
          <AbsoluteFill style={{ backgroundColor: "#0b0816", justifyContent: "center", alignItems: "center", padding: "0 70px" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32, textAlign: "center", marginBottom: 140 }}>
              <NekoMascot mood="dizzy" accent="#a855f7" scale={1.1} />
              <div style={{ color: "#ffffff", fontSize: 68, fontWeight: 900, lineHeight: 1.12 }}>
                TAG THE FRIEND WHO RUINS EVERY PLAN
              </div>
              <div
                style={{
                  backgroundColor: "#a855f7",
                  color: "#ffffff",
                  fontSize: 38,
                  fontWeight: 900,
                  padding: "16px 36px",
                  borderRadius: 999,
                }}
              >
                Follow @itsnekorbx for Part 2
              </div>
            </div>
          </AbsoluteFill>
        </Sequence>

        {frame < 485 && (
          <div
            style={{
              position: "absolute",
              top: 76,
              left: 64,
              right: 64,
              backgroundColor: "rgba(10,10,20,0.86)",
              border: `4px solid ${meterColor}`,
              borderRadius: 22,
              padding: "18px 26px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ color: "#ffffff", fontSize: 28, fontWeight: 900, letterSpacing: 2 }}>
                ● REC | NOISE METER
              </span>
              <span style={{ color: meterColor, fontSize: 32, fontWeight: 900 }}>
                {dbValue} dB {dbValue >= 90 ? "BUSTED!" : ""}
              </span>
            </div>
            <div style={{ height: 20, width: "100%", backgroundColor: "#1e293b", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${meterPct}%`, backgroundColor: meterColor }} />
            </div>
          </div>
        )}
      </AbsoluteFill>

      <div style={{ position: "absolute", top: 0, left: 0, height: 14, width: `${progress}%`, backgroundColor: "#ff4d8d" }} />
    </AbsoluteFill>
  );
};
