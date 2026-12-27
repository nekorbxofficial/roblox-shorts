import React, { useRef, useEffect } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

import CAPTIONS from "../public/captions.json";

// First 3 "Huss!" beats fall inside the 13s window (ms -> nearest frame)
const HUSS_BEATS_MS = [8850, 10167, 11484];

// ---------- Shared blocky avatar (R6 style) ----------

const BlockAvatar: React.FC<{
  position: [number, number, number];
  shirt: string;
  pants?: string;
  skin?: string;
  isNeko?: boolean;
  armRaise?: number;
  rotY?: number;
  headY?: number;
}> = ({
  position,
  shirt,
  pants = "#1e293b",
  skin = "#f8d5b8",
  isNeko = false,
  armRaise = 0,
  rotY = 0,
  headY = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <mesh position={[-0.22, 0.45, 0]}>
      <boxGeometry args={[0.38, 0.9, 0.42]} />
      <meshStandardMaterial color={pants} roughness={0.7} />
    </mesh>
    <mesh position={[0.22, 0.45, 0]}>
      <boxGeometry args={[0.38, 0.9, 0.42]} />
      <meshStandardMaterial color={pants} roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.35, 0]}>
      <boxGeometry args={[0.88, 0.95, 0.48]} />
      <meshStandardMaterial color={shirt} roughness={0.5} />
    </mesh>
    <mesh position={[-0.66, 1.35 + armRaise * 0.25, armRaise * 0.2]} rotation={[-armRaise * 1.4, 0, 0.1]}>
      <boxGeometry args={[0.36, 0.9, 0.38]} />
      <meshStandardMaterial color={skin} roughness={0.5} />
    </mesh>
    <mesh position={[0.66, 1.35 + armRaise * 0.25, armRaise * 0.2]} rotation={[-armRaise * 1.4, 0, -0.1]}>
      <boxGeometry args={[0.36, 0.9, 0.38]} />
      <meshStandardMaterial color={skin} roughness={0.5} />
    </mesh>
    <mesh position={[0, 2.22 + headY, 0]}>
      <boxGeometry args={[0.72, 0.72, 0.72]} />
      <meshStandardMaterial color={skin} roughness={0.45} />
    </mesh>
    {isNeko && (
      <group>
        <mesh position={[0, 2.55, -0.02]}>
          <boxGeometry args={[0.78, 0.22, 0.78]} />
          <meshStandardMaterial color="#2b2247" />
        </mesh>
        <mesh position={[-0.26, 2.82, 0]} rotation={[0, 0, 0.18]}>
          <coneGeometry args={[0.16, 0.38, 4]} />
          <meshStandardMaterial color="#ff4d8d" />
        </mesh>
        <mesh position={[0.26, 2.82, 0]} rotation={[0, 0, -0.18]}>
          <coneGeometry args={[0.16, 0.38, 4]} />
          <meshStandardMaterial color="#ff4d8d" />
        </mesh>
      </group>
    )}
  </group>
);

// ---------- Scene A: Party crowd with flashing lights + bouncing blocky characters ----------

const PartyLight: React.FC<{ color: string; x: number; y: number; z: number; flashSpeed: number }> = ({
  color,
  x,
  y,
  z,
  flashSpeed,
}) => {
  const frame = useCurrentFrame();
  const intensity = 1.2 + Math.sin(frame * flashSpeed) * 0.8;
  return (
    <mesh position={[x, y, z]}>
      <sphereGeometry args={[0.14, 12, 12]} />
      <meshBasicMaterial color={color} />
      <pointLight position={[0, 0, 0]} intensity={intensity} distance={12} decay={2} color={color} />
    </mesh>
  );
};

const PartyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = (offset: number) => Math.abs(Math.sin((frame + offset) * 0.3)) * 0.5;

  const flashHue = (frame * 12) % 360;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial color="#1a1a2e" roughness={0.8} />
      </mesh>

      <pointLight position={[0, 5, 0]} intensity={0.8} color="#ffffff" />
      <ambientLight intensity={0.35} />

      {/* Flashing party lights (rapid color changes) */}
      {[-3, -1.5, 0, 1.5, 3].map((x, i) => (
        <PartyLight
          key={i}
          color={`hsl(${flashHue + i * 40}, 100%, 60%)`}
          x={x}
          y={4.2}
          z={-2}
          flashSpeed={0.4 + i * 0.1}
        />
      ))}

      <BlockAvatar position={[-1.8, bounce(0), -0.8]} shirt="#38bdf8" pants="#1e293b" armRaise={1} rotY={0.4} />
      <BlockAvatar position={[0, bounce(9), -1.2]} shirt="#facc15" pants="#1e293b" armRaise={1} />
      <BlockAvatar position={[1.8, bounce(18), -0.6]} shirt="#ef4444" pants="#1e293b" armRaise={1} rotY={-0.4} />
      <BlockAvatar position={[-0.9, bounce(27), -2.0]} shirt="#a855f7" pants="#1e293b" armRaise={0.6} />
      <BlockAvatar position={[0.9, bounce(36), -1.8]} shirt="#4ade80" pants="#1e293b" armRaise={0.6} />
    </group>
  );
};

// ---------- Scene B: Deadpan Neko R6 + procedural canvas face texture ----------

type FaceExpression = "deadpan" | "angry";

const NekoFace: React.FC<{ expression: FaceExpression }> = ({ expression }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;

    // Skin base
    ctx.fillStyle = "#f8d5b8";
    ctx.fillRect(0, 0, 256, 256);

    if (expression === "deadpan") {
      // Flat, deadpan eyes
      ctx.fillStyle = "#111111";
      ctx.fillRect(56, 96, 44, 10);
      ctx.fillRect(156, 96, 44, 10);
      // Small neutral mouth
      ctx.fillRect(102, 150, 52, 6);
    } else {
      // Angry / focused: slanted narrowed eyes + frown
      ctx.fillStyle = "#111111";
      ctx.beginPath();
      ctx.moveTo(52, 92);
      ctx.lineTo(96, 100);
      ctx.lineTo(90, 104);
      ctx.lineTo(46, 96);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(160, 92);
      ctx.lineTo(204, 100);
      ctx.lineTo(198, 104);
      ctx.lineTo(154, 96);
      ctx.fill();

      // Furrowed brows
      ctx.beginPath();
      ctx.moveTo(48, 84);
      ctx.lineTo(100, 88);
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#111111";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(156, 84);
      ctx.lineTo(208, 88);
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#111111";
      ctx.stroke();

      // Frown mouth
      ctx.beginPath();
      ctx.moveTo(94, 152);
      ctx.quadraticCurveTo(128, 164, 162, 152);
      ctx.lineWidth = 8;
      ctx.strokeStyle = "#111111";
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;

    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.map = texture;
      mat.needsUpdate = true;
    }
  }, [expression]);

  return (
    <mesh ref={meshRef} position={[0, 2.22, 0.38]}>
      <boxGeometry args={[0.72, 0.5, 0.02]} />
      <meshBasicMaterial color="#ffffff" />
    </mesh>
  );
};

const NekoScene: React.FC = () => {
  const frame = useCurrentFrame();
  // Deadpan for first ~2.5s of scene B, then angry/focused
  const expression: FaceExpression = frame < 210 ? "deadpan" : "angry";

  return (
    <group>
      <mesh position={[0, 0, -3]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#0a0a0f" roughness={1} />
      </mesh>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} color="#ffd166" />
      <pointLight position={[-3, 3, 2]} intensity={0.8} color="#ff4d8d" />
      <pointLight position={[3, 3, -2]} intensity={0.8} color="#38bdf8" />

      <NekoFace expression={expression} />

      {/* Neko R6 body */}
      <BlockAvatar position={[0, 0, 0]} shirt="#181825" pants="#181825" skin="#f8d5b8" isNeko={true} armRaise={0.3} />

      {/* Subtle idle float */}
      <group
        position={[0, Math.sin(frame * 0.15) * 0.05, 0]}
      />
    </group>
  );
};

// ---------- Scene C: Pulled-back 3/4 POV of hands pressing stacked burger ----------

const BurgerLayer: React.FC<{
  color: string;
  y: number;
  radius: number;
  height: number;
  segments?: number;
  rotationOffset?: number;
}> = ({ color, y, radius, height, segments = 16, rotationOffset = 0 }) => (
  <mesh position={[0, y, 0]} rotation={[0, rotationOffset, 0]}>
    <cylinderGeometry args={[radius, radius, height, segments]} />
    <meshStandardMaterial color={color} roughness={0.7} />
  </mesh>
);

const BurgerStack: React.FC = () => {
  const frame = useCurrentFrame();
  const press = Math.sin(frame * 0.5) * 0.02;

  return (
    <group position={[0, 0.9 + press, -0.4]}>
      {/* Bottom bun */}
      <BurgerLayer color="#d97706" y={0} radius={0.5} height={0.14} />
      {/* Patty */}
      <BurgerLayer color="#7f3d00" y={0.16} radius={0.48} height={0.09} />
      {/* Cheese */}
      <BurgerLayer color="#facc15" y={0.26} radius={0.52} height={0.05} rotationOffset={0.3} />
      {/* Lettuce */}
      <BurgerLayer color="#22c55e" y={0.33} radius={0.5} height={0.04} />
      {/* Tomato */}
      <BurgerLayer color="#ef4444" y={0.38} radius={0.46} height={0.05} />
      {/* Top bun */}
      <BurgerLayer color="#d97706" y={0.46} radius={0.5} height={0.12} />
    </group>
  );
};

const Hand: React.FC<{ side: "left" | "right"; pressAmount: number }> = ({ side, pressAmount }) => {
  const x = side === "left" ? -0.45 : 0.45;
  return (
    <mesh position={[x, 1.12 + pressAmount, -0.05]} rotation={[0.5, 0, side === "left" ? -0.3 : 0.3]}>
      <boxGeometry args={[0.4, 0.4, 1.1]} />
      <meshStandardMaterial color="#f8d5b8" roughness={0.5} />
    </mesh>
  );
};

const BurgerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera shake: strong jitter for ~8 frames after each Huss! beat
  const shakeFrames = HUSS_BEATS_MS.map((ms) => Math.round((ms / 1000) * fps));
  const isShaking = shakeFrames.some((f) => frame >= f && frame < f + 8);
  const shakeX = isShaking ? (Math.sin(frame * 11) * 0.15) : 0;
  const shakeY = isShaking ? (Math.cos(frame * 13) * 0.12) : 0;
  const shakeZ = isShaking ? (Math.sin(frame * 9) * 0.1) : 0;

  // Hands press harder on beats
  const pressAmount = shakeFrames.some((f) => frame >= f && frame < f + 12) ? -0.12 : 0;

  const camBase: [number, number, number] = [2.2, 2.4, 3.6];
  const camLook: [number, number, number] = [0, 1.1, -0.2];

  return (
    <group>
      <mesh position={[0, 0, -3]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#14141e" roughness={0.9} />
      </mesh>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#ffd166" />
      <pointLight position={[-2, 3, 1]} intensity={0.9} color="#facc15" />

      {/* Camera with shake applied via useThree */}
      <ShakeCamera pos={[camBase[0] + shakeX, camBase[1] + shakeY, camBase[2] + shakeZ]} look={camLook} />

      {/* Table */}
      <mesh position={[0, 0.5, -0.4]}>
        <boxGeometry args={[4, 0.15, 3]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.8} />
      </mesh>

      {/* Burger stack */}
      <BurgerStack />

      {/* Hands pressing the burger */}
      <Hand side="left" pressAmount={pressAmount} />
      <Hand side="right" pressAmount={pressAmount} />
    </group>
  );
};

const ShakeCamera: React.FC<{ pos: [number, number, number]; look: [number, number, number] }> = ({
  pos,
  look,
}) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};

// ---------- Caption overlay: bold yellow, red on HUSS! ----------

const WordCaption: React.FC<{ word: string; isHuss: boolean }> = ({ word, isHuss }) => {
  const frame = useCurrentFrame();
  const pop = Math.abs(Math.sin(frame * 0.5)) * 0.15 + 1;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 300,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        fontSize: 78,
        fontWeight: 900,
        lineHeight: 1.1,
        textTransform: "uppercase",
        transform: `scale(${pop})`,
        color: isHuss ? "#ef4444" : "#fde047",
        WebkitTextStroke: isHuss ? "6px #7f1d1d" : "6px #713f12",
        textShadow: isHuss
          ? "0 8px 0 #000000, 0 14px 32px rgba(239,68,68,0.7)"
          : "0 8px 0 #000000, 0 14px 32px rgba(0,0,0,0.8)",
      }}
    >
      {word}
    </div>
  );
};

// ---------- Main composition ----------

export const NekoHussStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame / fps) * 1000;

  const scene = frame < 130 ? "A" : frame < 260 ? "B" : "C";

  const active = CAPTIONS.find((c) => timeMs >= c.start && timeMs < c.end);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050508",
        fontFamily: "DejaVu Sans, Liberation Sans, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("voiceover.mp3")} />
      <Audio src={staticFile("party.wav")} />

      {HUSS_BEATS_MS.map((ms, i) => (
        <Sequence key={i} from={Math.round((ms / 1000) * fps)}>
          <Audio src={staticFile("huss.wav")} volume={1.0} />
        </Sequence>
      ))}

      <ThreeCanvas width={1080} height={1920} camera={{ fov: 42 }}>
        {scene === "A" && <PartyScene />}
        {scene === "B" && <NekoScene />}
        {scene === "C" && <BurgerScene />}
      </ThreeCanvas>

      {active && (
        <WordCaption word={active.word} isHuss={active.word.toLowerCase() === "huss"} />
      )}
    </AbsoluteFill>
  );
};
