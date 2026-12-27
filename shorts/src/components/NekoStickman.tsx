import React from "react";

export type Expression = "deadpan" | "lockedIn" | "shocked" | "huss";

export interface NekoStickmanProps {
  expression?: Expression;
  hasApron?: boolean;
  hasHeadband?: boolean;
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const NekoStickman: React.FC<NekoStickmanProps> = ({
  expression = "deadpan",
  hasApron = false,
  hasHeadband = false,
  scale = 1,
  className,
  style,
}) => {
  // SVG dimensions 400 x 600
  return (
    <div className={className} style={{ width: 400 * scale, height: 600 * scale, ...style }}>
      <svg
        viewBox="0 0 400 600"
        width="100%"
        height="100%"
        style={{ overflow: "visible" }}
      >
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="0" floodColor="#000000" floodOpacity="1" />
          </filter>
        </defs>

        {/* Limbs / Body (Behind head or layered cleanly) */}
        {/* Legs */}
        <line
          x1="200"
          y1="340"
          x2="150"
          y2="520"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="200"
          y1="340"
          x2="250"
          y2="520"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Torso */}
        <line
          x1="200"
          y1="220"
          x2="200"
          y2="340"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Apron if enabled */}
        {hasApron && (
          <g>
            <path
              d="M 175 240 L 225 240 L 235 380 L 165 380 Z"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Pocket or icon on apron */}
            <rect x="185" y="290" width="30" height="25" rx="4" fill="#FF6B9E" stroke="#000000" strokeWidth="4" />
          </g>
        )}

        {/* Arms */}
        {expression === "lockedIn" || expression === "huss" ? (
          // Arms clenched forward / cooking / hyped
          <>
            <path
              d="M 200 250 L 150 250 L 170 200"
              fill="none"
              stroke="#000000"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 200 250 L 250 250 L 230 200"
              fill="none"
              stroke="#000000"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : expression === "shocked" ? (
          // Arms raised up in shock
          <>
            <line x1="200" y1="250" x2="120" y2="170" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
            <line x1="200" y1="250" x2="280" y2="170" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
          </>
        ) : (
          // Default deadpan idle arms hanging straight down at her sides
          <>
            <line x1="200" y1="250" x2="175" y2="340" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
            <line x1="200" y1="250" x2="225" y2="340" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
          </>
        )}

        {/* Head Group */}
        <g transform="translate(200, 140)">
          {/* Cat Ears */}
          <polygon
            points="-70,-45 -110,-115 -25,-75"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <polygon
            points="-68,-52 -98,-102 -35,-72"
            fill="#FF6B9E"
          />

          <polygon
            points="70,-45 110,-115 25,-75"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="10"
            strokeLinejoin="round"
          />
          <polygon
            points="68,-52 98,-102 35,-72"
            fill="#FF6B9E"
          />

          {/* White Circle Head */}
          <circle
            cx="0"
            cy="0"
            r="80"
            fill="#ffffff"
            stroke="#000000"
            strokeWidth="10"
          />

          {/* Headband if enabled */}
          {hasHeadband && (
            <g>
              <path
                d="M -78 -20 C -40 -40 40 -40 78 -20 L 75 0 C 40 -20 -40 -20 -75 0 Z"
                fill="#FF6B9E"
                stroke="#000000"
                strokeWidth="6"
              />
            </g>
          )}

          {/* Facial Expressions */}
          {expression === "deadpan" && (
            <g>
              {/* Flat eyes */}
              <rect x="-38" y="-12" width="22" height="8" rx="4" fill="#000000" />
              <rect x="16" y="-12" width="22" height="8" rx="4" fill="#000000" />
              {/* Straight line mouth */}
              <line x1="-14" y1="25" x2="14" y2="25" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
            </g>
          )}

          {expression === "lockedIn" && (
            <g>
              {/* Slanted focused eyes */}
              <line x1="-42" y1="-18" x2="-18" y2="-8" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              <line x1="18" y1="-8" x2="42" y2="-18" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              {/* Determined smirk mouth */}
              <path d="M -16 22 Q 0 32 18 20" fill="none" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
            </g>
          )}

          {expression === "shocked" && (
            <g>
              {/* Wide circular eyes */}
              <circle cx="-28" cy="-12" r="10" fill="#ffffff" stroke="#000000" strokeWidth="5" />
              <circle cx="-28" cy="-12" r="3" fill="#000000" />

              <circle cx="28" cy="-12" r="10" fill="#ffffff" stroke="#000000" strokeWidth="5" />
              <circle cx="28" cy="-12" r="3" fill="#000000" />

              {/* O open mouth */}
              <ellipse cx="0" cy="28" rx="12" ry="18" fill="#000000" />
            </g>
          )}

          {expression === "huss" && (
            <g>
              {/* Bold angled >< eyes instead of hollow squares */}
              <line x1="-42" y1="-20" x2="-16" y2="-4" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              <line x1="-42" y1="-4" x2="-16" y2="-20" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              <line x1="16" y1="-20" x2="42" y2="-4" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              <line x1="16" y1="-4" x2="42" y2="-20" stroke="#000000" strokeWidth="8" strokeLinecap="round" />
              {/* Big screaming mouth */}
              <path d="M -22 18 L 22 18 L 16 42 L -16 42 Z" fill="#000000" stroke="#000000" strokeWidth="4" strokeLinejoin="round" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
