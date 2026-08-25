import React from 'react';

interface MoutryxOfficialVectorLogoProps {
  className?: string;
  color?: string;
  leafColor?: string;
  textColor?: string;
  showSubtitle?: boolean;
  height?: number | string;
  width?: number | string;
  variant?: 'full' | 'symbol' | 'horizontal';
}

export const MoutryxOfficialVectorLogo: React.FC<MoutryxOfficialVectorLogoProps> = ({
  className = '',
  color = '#05521F',
  leafColor,
  textColor,
  showSubtitle = true,
  height,
  width,
  variant = 'full',
}) => {
  const mainColor = color;
  const leafFill = leafColor || (color === '#FFFFFF' ? '#FFFFFF' : '#3FA34D');
  const textFill = textColor || color;

  if (variant === 'symbol') {
    // Only the dynamic 'X' with stylized foliage agro branch
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ height: height || '100%', width: width || 'auto' }}
      >
        {/* Main X stroke 1: Top-Left to Bottom-Right */}
        <path
          d="M 50 80 L 140 80 L 320 340 L 230 340 Z"
          fill={mainColor}
        />
        {/* Dynamic Curved Swoosh Arc into Foliage */}
        <path
          d="M 30 360 C 110 280 220 180 300 80 C 275 140 200 230 110 320 Z"
          fill={mainColor}
        />
        {/* X stroke 2: Top-Right */}
        <path
          d="M 240 80 L 330 80 L 260 180 L 195 180 Z"
          fill={mainColor}
        />
        {/* Agro Leaf 1 (Top Upper Leaf) */}
        <path
          d="M 290 85 C 295 40 335 15 360 20 C 365 45 345 85 300 95 C 290 90 288 88 290 85 Z"
          fill={leafFill}
        />
        {/* Leaf 1 Center Vein */}
        <path
          d="M 292 87 Q 325 50 358 22"
          stroke={color === '#FFFFFF' ? mainColor : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Agro Leaf 2 (Right Side Leaf) */}
        <path
          d="M 305 100 C 335 95 375 110 375 135 C 350 145 315 135 300 108 Z"
          fill={leafFill}
        />
        {/* Leaf 2 Center Vein */}
        <path
          d="M 304 105 Q 338 118 372 133"
          stroke={color === '#FFFFFF' ? mainColor : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1150 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ height: height || '100%', width: width || 'auto' }}
    >
      <g>
        {/* MOUTRY LETTERS */}
        {/* M */}
        <path
          d="M 40 300 L 40 140 L 95 140 L 140 220 L 185 140 L 240 140 L 240 300 L 195 300 L 195 200 L 155 270 L 125 270 L 85 200 L 85 300 Z"
          fill={textFill}
        />

        {/* O */}
        <path
          d="M 260 220 C 260 165 285 135 340 135 C 395 135 420 165 420 220 C 420 275 395 305 340 305 C 285 305 260 275 260 220 Z M 305 220 C 305 255 318 268 340 268 C 362 268 375 255 375 220 C 375 185 362 172 340 172 C 318 172 305 185 305 220 Z"
          fill={textFill}
        />

        {/* U */}
        <path
          d="M 440 140 L 485 140 L 485 240 C 485 260 495 270 515 270 C 535 270 545 260 545 240 L 545 140 L 590 140 L 590 240 C 590 282 565 305 515 305 C 465 305 440 282 440 240 Z"
          fill={textFill}
        />

        {/* T */}
        <path
          d="M 605 140 L 730 140 L 730 177 L 690 177 L 690 300 L 645 300 L 645 177 L 605 177 Z"
          fill={textFill}
        />

        {/* R (with distinctive geometric tech cut) */}
        <path
          d="M 745 140 L 845 140 C 885 140 905 155 905 190 C 905 215 890 230 865 235 L 910 300 L 860 300 L 820 245 L 790 245 L 790 300 L 745 300 Z M 790 175 L 790 215 L 840 215 C 855 215 862 208 862 195 C 862 182 855 175 840 175 Z"
          fill={textFill}
        />

        {/* Y */}
        <path
          d="M 915 140 L 965 140 L 1005 215 L 1045 140 L 1095 140 L 1030 245 L 1030 300 L 985 300 L 985 245 Z"
          fill={textFill}
        />

        {/* ================= X WITH AGRO LEAVES ================= */}
        {/* Diagonal 1: Top-Left to Bottom-Right */}
        <path
          d="M 1035 140 L 1080 140 L 1150 240 L 1180 300 L 1130 300 L 1095 245 Z"
          fill={mainColor}
        />

        {/* Dynamic Curved Arch from bottom-left through X into the top-right foliage */}
        <path
          d="M 975 350 C 1030 280 1100 200 1155 145 C 1140 180 1085 250 1025 320 Z"
          fill={mainColor}
        />

        {/* X Top Right Stroke */}
        <path
          d="M 1120 140 L 1165 140 L 1135 190 L 1095 190 Z"
          fill={mainColor}
        />

        {/* Leaf 1 (Top Foliage) */}
        <path
          d="M 1155 140 C 1160 90 1195 65 1220 70 C 1225 95 1205 135 1165 148 C 1155 144 1153 142 1155 140 Z"
          fill={leafFill}
        />
        <path
          d="M 1157 142 Q 1188 100 1218 72"
          stroke={color === '#FFFFFF' ? mainColor : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Leaf 2 (Right Foliage) */}
        <path
          d="M 1170 155 C 1200 150 1238 165 1238 190 C 1213 200 1180 190 1165 162 Z"
          fill={leafFill}
        />
        <path
          d="M 1168 159 Q 1202 172 1235 188"
          stroke={color === '#FFFFFF' ? mainColor : '#FFFFFF'}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* ================= SUBTITLE: GESTÃO AEROAGRÍCOLA ================= */}
        {showSubtitle && (
          <g>
            {/* Left Dash */}
            <rect x="40" y="360" width="70" height="5" rx="2.5" fill={textFill} />
            {/* Subtitle Text */}
            <text
              x="575"
              y="368"
              textAnchor="middle"
              fill={textFill}
              fontSize="24"
              fontWeight="800"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="0.45em"
            >
              GESTÃO AEROAGRÍCOLA
            </text>
            {/* Right Dash */}
            <rect x="1040" y="360" width="70" height="5" rx="2.5" fill={textFill} />
          </g>
        )}
      </g>
    </svg>
  );
};
