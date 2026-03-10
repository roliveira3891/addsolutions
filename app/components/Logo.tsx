"use client";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ size = "md", className = "" }: LogoProps) {
  const sizes = {
    sm: { width: 140, height: 30 },
    md: { width: 180, height: 40 },
    lg: { width: 240, height: 52 },
  };
  const { width, height } = sizes[size];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 52"
      width={width}
      height={height}
      fill="none"
      className={className}
      aria-label="ADD Solutions"
    >
      {/* Geometric mark: stacked arrow-diamonds */}
      <g>
        {/* Back diamond glow */}
        <polygon
          points="4,44 24,10 44,44"
          fill="url(#grad1)"
          opacity="0.9"
        />
        <polygon
          points="18,44 38,10 58,44"
          fill="url(#grad2)"
          opacity="0.85"
        />
        {/* Accent line */}
        <line x1="4" y1="44" x2="58" y2="44" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        {/* Center highlight dot */}
        <circle cx="31" cy="44" r="2.5" fill="#7dd3fc" />
      </g>

      {/* ADD text */}
      <text
        x="72"
        y="40"
        fontFamily="Syne, system-ui, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.5"
        fill="#f8fafc"
      >
        ADD
      </text>

      {/* SOLUTIONS text */}
      <text
        x="130"
        y="40"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontWeight="400"
        fontSize="20"
        letterSpacing="2.5"
        fill="#0ea5e9"
      >
        SOLUTIONS
      </text>

      {/* Gradients */}
      <defs>
        <linearGradient id="grad1" x1="4" y1="44" x2="24" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="grad2" x1="18" y1="44" x2="38" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
