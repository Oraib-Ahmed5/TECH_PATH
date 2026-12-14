import React from 'react';

export type MascotMood =
  | 'idle'
  | 'welcome'
  | 'talking'
  | 'thinking'
  | 'excited'
  | 'pointing';

interface MascotRobotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

/**
 * Cute, futuristic 3D-styled SVG robot mascot ("Byte") with expressive eyes,
 * glowing cyan/blue accents, and smooth CSS animations for every mood.
 */
export const MascotRobot: React.FC<MascotRobotProps> = ({
  mood = 'idle',
  size = 64,
  className = '',
}) => {
  const bodyAnimClass =
    mood === 'excited'
      ? 'animate-mascot-excited'
      : mood === 'thinking'
        ? 'animate-mascot-think'
        : 'animate-mascot-float';

  const isTalking = mood === 'talking';
  const isWaving = mood === 'welcome';
  const isPointing = mood === 'pointing';
  const isThinking = mood === 'thinking';
  const isExcited = mood === 'excited';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${bodyAnimClass} select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* 3D metallic & glossy gradients matching TECH PATH theme */}
        <radialGradient id="headGrad" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="55%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#334155" />
        </radialGradient>

        <radialGradient id="bodyGrad" cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="60%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#1E293B" />
        </radialGradient>

        <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#071426" />
          <stop offset="100%" stopColor="#0F2544" />
        </linearGradient>

        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>

        <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="50" cy="94" rx="22" ry="4" fill="#020617" opacity="0.55" />

      {/* Left Arm (points when mood === 'pointing') */}
      <g className={isPointing ? 'animate-mascot-point' : ''}>
        <rect
          x="14"
          y="60"
          width="11"
          height="20"
          rx="5.5"
          fill="url(#bodyGrad)"
          stroke="#475569"
          strokeWidth="1"
        />
        <circle cx="19.5" cy="79" r="4.5" fill="url(#accentGrad)" />
      </g>

      {/* Right Arm (waves when mood === 'welcome') */}
      <g className={isWaving ? 'animate-mascot-wave' : ''}>
        <rect
          x="75"
          y="60"
          width="11"
          height="20"
          rx="5.5"
          fill="url(#bodyGrad)"
          stroke="#475569"
          strokeWidth="1"
        />
        <circle cx="80.5" cy="79" r="4.5" fill="url(#accentGrad)" />
      </g>

      {/* Torso */}
      <g className="animate-mascot-breathe">
        <rect
          x="27"
          y="56"
          width="46"
          height="30"
          rx="14"
          fill="url(#bodyGrad)"
          stroke="#475569"
          strokeWidth="1.2"
        />
        {/* Chest core */}
        <circle
          cx="50"
          cy="71"
          r="7.5"
          fill="#071426"
          stroke="#22D3EE"
          strokeWidth="1.5"
        />
        <circle
          cx="50"
          cy="71"
          r="3.8"
          fill="url(#accentGrad)"
          filter="url(#cyanGlow)"
        />
      </g>

      {/* Antenna */}
      <line
        x1="50"
        y1="18"
        x2="50"
        y2="9"
        stroke="#64748B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle
        cx="50"
        cy="8"
        r="4"
        fill={isThinking ? '#F59E0B' : '#22D3EE'}
        filter="url(#cyanGlow)"
      />

      {/* Ear pods */}
      <rect x="19" y="32" width="6" height="14" rx="3" fill="url(#accentGrad)" />
      <rect x="75" y="32" width="6" height="14" rx="3" fill="url(#accentGrad)" />

      {/* 3D Head */}
      <rect
        x="23"
        y="17"
        width="54"
        height="41"
        rx="18"
        fill="url(#headGrad)"
        stroke="#64748B"
        strokeWidth="1.2"
      />

      {/* Glossy Visor */}
      <rect
        x="29"
        y="24"
        width="42"
        height="27"
        rx="11"
        fill="url(#visorGrad)"
        stroke="#22D3EE"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Visor subtle reflection */}
      <path
        d="M34 27 Q48 25 63 27"
        stroke="#F8FAFC"
        strokeOpacity="0.22"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Expressive Eyes */}
      <g className="animate-mascot-blink" filter="url(#cyanGlow)">
        {isExcited ? (
          <>
            {/* Happy curved eyes */}
            <path
              d="M36 37 Q40 32 44 37"
              stroke="#22D3EE"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M56 37 Q60 32 64 37"
              stroke="#22D3EE"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </>
        ) : isThinking ? (
          <>
            {/* Thinking eyes: one raised, one squinting */}
            <circle cx="40" cy="35" r="4.2" fill="#22D3EE" />
            <circle cx="41.2" cy="33.8" r="1.4" fill="#FFFFFF" />
            <rect x="55" y="34" width="9" height="3" rx="1.5" fill="#22D3EE" />
          </>
        ) : (
          <>
            {/* Friendly glowing eyes */}
            <circle cx="40" cy="36" r="4.4" fill="#22D3EE" />
            <circle cx="41.3" cy="34.5" r="1.5" fill="#FFFFFF" />
            <circle cx="60" cy="36" r="4.4" fill="#22D3EE" />
            <circle cx="61.3" cy="34.5" r="1.5" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Expressive Mouth */}
      {isTalking ? (
        <ellipse
          cx="50"
          cy="45"
          rx="5"
          ry="3.2"
          fill="#22D3EE"
          className="animate-mascot-talk"
          filter="url(#cyanGlow)"
        />
      ) : isThinking ? (
        <circle cx="53" cy="45" r="2.1" fill="#22D3EE" opacity="0.85" />
      ) : (
        <path
          d="M44 44 Q50 48.5 56 44"
          stroke="#22D3EE"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          filter="url(#cyanGlow)"
        />
      )}

      {/* Sparkles when excited */}
      {isExcited && (
        <g fill="#22D3EE" filter="url(#cyanGlow)">
          <circle cx="15" cy="20" r="2.2" />
          <circle cx="85" cy="18" r="2.5" />
          <circle cx="88" cy="44" r="1.8" />
        </g>
      )}
    </svg>
  );
};
