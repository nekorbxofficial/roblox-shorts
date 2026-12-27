import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";

const CameraRig: React.FC<{ pos: [number, number, number]; look: [number, number, number] }> = ({
  pos,
  look,
}) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};

const BlockAvatar: React.FC<{
  position: [number, number, number];
  shirt: string;
  pants?: string;
  skin?: string;
  isNeko?: boolean;
  armRaise?: number;
  rotY?: number;
}> = ({ position, shirt, pants = "#1e293b", skin = "#f8d5b8", isNeko = false, armRaise = 0, rotY = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {/* Legs */}
    <mesh position={[-0.22, 0.45, 0]}>
      <boxGeometry args={[0.38, 0.9, 0.42]} />
      <meshStandardMaterial color={pants} roughness={0.6} />
    </mesh>
    <mesh position={[0.22, 0.45, 0]}>
      <boxGeometry args={[0.38, 0.9, 0.42]} />
      <meshStandardMaterial color={pants} roughness={0.6} />
    </mesh>
    {/* Torso */}
    <mesh position={[0, 1.35, 0]}>
      <boxGeometry args={[0.88, 0.95, 0.48]} />
      <meshStandardMaterial color={shirt} roughness={0.5} />
    </mesh>
    {/* Arms */}
    <mesh position={[-0.66, 1.35 + armRaise * 0.25, armRaise * 0.2]} rotation={[-armRaise * 1.4, 0, 0.1]}>
      <boxGeometry args={[0.36, 0.9, 0.38]} />
      <meshStandardMaterial color={skin} roughness={0.5} />
    </mesh>
    <mesh position={[0.66, 1.35 + armRaise * 0.25, armRaise * 0.2]} rotation={[-armRaise * 1.4, 0, -0.1]}>
      <boxGeometry args={[0.36, 0.9, 0.38]} />
      <meshStandardMaterial color={skin} roughness={0.5} />
    </mesh>
    {/* Head */}
    <mesh position={[0, 2.22, 0]}>
      <boxGeometry args={[0.72, 0.72, 0.72]} />
      <meshStandardMaterial color={skin} roughness={0.45} />
    </mesh>
    {/* Deadpan Eyes & Mouth */}
    <mesh position={[-0.14, 2.26, 0.37]}>
      <boxGeometry args={[0.09, 0.11, 0.02]} />
      <meshBasicMaterial color="#111111" />
    </mesh>
    <mesh position={[0.14, 2.26, 0.37]}>
      <boxGeometry args={[0.09, 0.11, 0.02]} />
      <meshBasicMaterial color="#111111" />
    </mesh>
    <mesh position={[0, 2.06, 0.37]}>
      <boxGeometry args={[0.22, 0.04, 0.02]} />
      <meshBasicMaterial color="#111111" />
    </mesh>
    {/* NekoRBX Cat Ears & Hair */}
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

const CAPTIONS: { from: number; to: number; word: string }[] = [
  { from: 5, to: 22, word: "IN" },
  { from: 22, to: 40, word: "THIS" },
  { from: 40, to: 60, word: "TOWN," },
  { from: 60, to: 88, word: "EVERYBODY PARTIES." },
  { from: 94, to: 112, word: "WHILE" },
  { from: 112, to: 130, word: "THEY" },
  { from: 130, to: 150, word: "PARTY," },
  { from: 150, to: 178, word: "I TRAIN." },
  { from: 185, to: 197, word: "HUSS!" },
  { from: 200, to: 212, word: "HUSS!" },
  { from: 215, to: 227, word: "HUSS!" },
  { from: 230, to: 242, word: "HUSS!" },
  { from: 245, to: 257, word: "HUSS!" },
  { from: 260, to: 270, word: "HUSS!" },
];

const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = frame < 90 ? 1 : frame < 180 ? 2 : 3;
  const partyJump = (offset: number) => Math.abs(Math.sin((frame + offset) * 0.25)) * 0.55;

  // 6 rapid HUSS! hits between frames 185 and 265
  const hussLocal = Math.max(0, frame - 185);
  const hussBeat = Math.sin(hussLocal * 0.84);
  const camPos: [number, number, number] =
    shot === 1 ? [0, 2.3, 6.2] : shot === 2 ? [0, 2.15, 3.6] : [0, 2.35 + Math.abs(hussBeat) * 0.08, 0.85];
  const camLook: [number, number, number] =
    shot === 1 ? [0, 1.5, 0] : shot === 2 ? [0, 1.75, -1.5] : [0, 0.9, -0.35];

  return (
    <>
      <CameraRig pos={camPos} look={camLook} />
      <color attach="background" args={[shot === 1 ? "#17132c" : "#1f1829"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 7, 5]} intensity={1.3} color="#fff2d6" />
      <pointLight position={[-3, 3.5, 1]} intensity={1.2} color="#ff4d8d" />
      <pointLight position={[3, 3.5, -2]} intensity={1.2} color="#38bdf8" />

      {/* SHOT 1: PARTY TOWN OUTSIDE */}
      {shot === 1 && (
        <group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
            <planeGeometry args={[20, 20]} />
            <meshStandardMaterial color="#2c3e50" />
          </mesh>
          {/* Glowing Party String Lights */}
          {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => (
            <mesh key={i} position={[x, 3.9 - Math.abs(x) * 0.12, -1.5]}>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshBasicMaterial color={["#facc15", "#ff4d8d", "#38bdf8", "#4ade80", "#f97316"][i]} />
            </mesh>
          ))}
          <BlockAvatar position={[-1.7, partyJump(0), -0.5]} shirt="#38bdf8" armRaise={1} rotY={0.3} />
          <BlockAvatar position={[0, partyJump(12), -1.2]} shirt="#facc15" armRaise={1} />
          <BlockAvatar position={[1.7, partyJump(24), -0.4]} shirt="#4ade80" armRaise={1} rotY={-0.3} />
        </group>
      )}

      {/* SHOT 2: INSIDE ROOM + WINDOW PARTY BEHIND NEKORBX */}
      {shot === 2 && (
        <group>
          {/* Back Wall with Window Frame */}
          <mesh position={[-2.6, 2.2, -2.2]}><boxGeometry args={[2.6, 5, 0.3]} /><meshStandardMaterial color="#3b2f4a" /></mesh>
          <mesh position={[2.6, 2.2, -2.2]}><boxGeometry args={[2.6, 5, 0.3]} /><meshStandardMaterial color="#3b2f4a" /></mesh>
          <mesh position={[0, 0.6, -2.2]}><boxGeometry args={[2.8, 1.5, 0.3]} /><meshStandardMaterial color="#3b2f4a" /></mesh>
          <mesh position={[0, 4.1, -2.2]}><boxGeometry args={[2.8, 1.4, 0.3]} /><meshStandardMaterial color="#3b2f4a" /></mesh>
          {/* Party Crowd Visible Outside Window */}
          <BlockAvatar position={[-0.75, 0.5 + partyJump(5), -4.2]} shirt="#ff4d8d" armRaise={1} />
          <BlockAvatar position={[0.75, 0.5 + partyJump(18), -4.4]} shirt="#38bdf8" armRaise={1} />
          {/* Wooden Desk */}
          <mesh position={[0, 1.05, 0.9]}>
            <boxGeometry args={[3.4, 0.18, 1.4]} />
            <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
          </mesh>
          {/* Burger Prop on Desk */}
          <mesh position={[0.55, 1.25, 0.85]}>
            <cylinderGeometry args={[0.22, 0.22, 0.18, 12]} />
            <meshStandardMaterial color="#e09f3e" />
          </mesh>
          {/* Deadpan NekoRBX Seated at Desk */}
          <BlockAvatar position={[0, -0.1, -0.05]} shirt="#181825" isNeko={true} armRaise={0.25} />
        </group>
      )}

      {/* SHOT 3: FIRST-PERSON POV HUSS! WRAPPING */}
      {shot === 3 && (
        <group>
          {/* Wooden Desk Surface */}
          <mesh position={[0, 0.8, -0.4]}>
            <boxGeometry args={[4.5, 0.2, 3.2]} />
            <meshStandardMaterial color="#8b5a2b" roughness={0.7} />
          </mesh>
          {/* Wrapper Paper & Burger */}
          <mesh position={[0, 0.92, -0.35]} rotation={[0, hussBeat * 0.25, 0]}>
            <boxGeometry args={[0.85, 0.03, 0.85]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <mesh position={[0, 1.06, -0.35]} scale={[1 + Math.abs(hussBeat) * 0.08, 1 - Math.abs(hussBeat) * 0.1, 1]}>
            <cylinderGeometry args={[0.26, 0.26, 0.24, 14]} />
            <meshStandardMaterial color="#d97706" />
          </mesh>
          {/* Blocky POV Left & Right Hands Slapping Rapidly */}
          <mesh position={[-0.45 + hussBeat * 0.18, 1.22, -0.15]} rotation={[0.45, 0, -0.25]}>
            <boxGeometry args={[0.34, 0.34, 1.05]} />
            <meshStandardMaterial color="#f8d5b8" />
          </mesh>
          <mesh position={[0.45 - hussBeat * 0.18, 1.22, -0.15]} rotation={[0.45, 0, 0.25]}>
            <boxGeometry args={[0.34, 0.34, 1.05]} />
            <meshStandardMaterial color="#f8d5b8" />
          </mesh>
        </group>
      )}
    </>
  );
};

export const Neko3DTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const active = CAPTIONS.find((c) => frame >= c.from && frame < c.to);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {[185, 200, 215, 230, 245, 260].map((f) => (
        <Sequence key={f} from={f}>
          <Audio src={staticFile("sfx-tick.wav")} volume={0.95} />
        </Sequence>
      ))}
      <ThreeCanvas width={width} height={height} camera={{ fov: 46 }}>
        <Scene3D />
      </ThreeCanvas>
      {active && (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: 30,
            right: 30,
            textAlign: "center",
            fontFamily: "DejaVu Sans, Arial, sans-serif",
            fontSize: 64,
            fontWeight: 900,
            color: "#fde047",
            WebkitTextStroke: "4px #000000",
            textShadow: "0 6px 0 #000000",
          }}
        >
          {active.word}
        </div>
      )}
    </AbsoluteFill>
  );
};
