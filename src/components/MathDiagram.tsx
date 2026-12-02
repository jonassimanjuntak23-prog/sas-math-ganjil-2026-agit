import React from 'react';
import { DiagramKind, DiagramSpec } from '../types/assessment';

interface MathDiagramProps {
  diagram: DiagramSpec;
}

const TEAL = '#0d9488';
const TEAL_DARK = '#0f766e';
const TEAL_FILL = '#ccfbf1';
const TEAL_SOFT = '#f0fdfa';
const NAVY = '#0f172a';
const SLATE = '#475569';
const GRID = '#cbd5e1';

function RightAngleMarker({ x, y, dx, dy }: { x: number; y: number; dx: number; dy: number }) {
  return (
    <path
      d={`M ${x + dx} ${y} L ${x + dx} ${y + dy} L ${x} ${y + dy}`}
      fill="none"
      stroke={TEAL_DARK}
      strokeWidth={1.6}
    />
  );
}

function renderDiagramBody(kind: DiagramKind): React.ReactNode {
  switch (kind) {
    case 'rect-garden-diagonal': {
      // 9m x 12m exact 3:4 aspect ratio -> 180 x 135
      return (
        <g>
          <rect x={85} y={40} width={190} height={142.5} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <line x1={85} y1={182.5} x2={275} y2={40} stroke={TEAL} strokeWidth={2.5} strokeDasharray="6 4" />
          <RightAngleMarker x={85} y={182.5} dx={12} dy={-12} />
          <RightAngleMarker x={275} y={182.5} dx={-12} dy={-12} />
          <text x={180} y={202} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">12 m</text>
          <text x={66} y={114} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="600">9 m</text>
          <text x={172} y={102} textAnchor="middle" fill={TEAL_DARK} fontSize="13" fontWeight="700">d = ?</text>
        </g>
      );
    }

    case 'ladder-wall': {
      // base 5, height 12 -> 1:2.4 proportion -> width 65, height 156
      return (
        <g>
          {/* Ground and Wall */}
          <line x1={70} y1={190} x2={290} y2={190} stroke={SLATE} strokeWidth={2.5} />
          <line x1={120} y1={24} x2={120} y2={190} stroke={NAVY} strokeWidth={4} />
          {/* Wall hatching */}
          {[36, 56, 76, 96, 116, 136, 156, 176].map((y) => (
            <line key={y} x1={108} y1={y + 8} x2={120} y2={y} stroke={GRID} strokeWidth={1.4} />
          ))}
          {/* Ladder */}
          <line x1={120} y1={34} x2={185} y2={190} stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
          <RightAngleMarker x={120} y={190} dx={11} dy={-11} />
          <text x={152.5} y={209} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">5 m</text>
          <text x={98} y={116} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="600">12 m</text>
          <text x={176} y={106} textAnchor="start" fill={TEAL_DARK} fontSize="13" fontWeight="700">L = ?</text>
        </g>
      );
    }

    case 'screen-diagonal': {
      // 7cm wide x 24cm high (tall portrait orientation or horizontal 24x7? Width=7, Height=24 -> vertical display)
      return (
        <g>
          <rect x={148} y={22} width={64} height={176} rx={4} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.5} />
          <line x1={148} y1={198} x2={212} y2={22} stroke={TEAL} strokeWidth={2.2} strokeDasharray="5 4" />
          <RightAngleMarker x={148} y={198} dx={10} dy={-10} />
          <text x={180} y={215} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">7 cm</text>
          <text x={135} y={114} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700">h = ?</text>
          <text x={224} y={114} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="600">Diagonal = 25 cm</text>
        </g>
      );
    }

    case 'rect-field-diagonal': {
      // 24m length x 10m width -> 240 x 100
      return (
        <g>
          <rect x={60} y={60} width={240} height={100} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <line x1={60} y1={160} x2={300} y2={60} stroke={TEAL} strokeWidth={2.3} strokeDasharray="6 4" />
          <RightAngleMarker x={60} y={160} dx={12} dy={-12} />
          <text x={180} y={182} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">24 m</text>
          <text x={48} y={114} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700">w = ?</text>
          <text x={182} y={102} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">26 m</text>
        </g>
      );
    }

    case 'square-diagonal-var':
    case 'square-diagonal-num': {
      const label = kind === 'square-diagonal-var' ? 'd cm' : '14 m';
      return (
        <g>
          <rect x={115} y={40} width={130} height={130} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <line x1={115} y1={170} x2={245} y2={40} stroke={TEAL} strokeWidth={2.5} strokeDasharray="6 4" />
          <RightAngleMarker x={115} y={170} dx={12} dy={-12} />
          {/* Equal side tick marks */}
          <line x1={175} y1={165} x2={185} y2={175} stroke={NAVY} strokeWidth={1.6} />
          <line x1={110} y1={100} x2={120} y2={110} stroke={NAVY} strokeWidth={1.6} />
          <text x={180} y={192} textAnchor="middle" fill={SLATE} fontSize="12.5" fontWeight="600">Equal sides (s)</text>
          <text x={165} y={96} textAnchor="middle" fill={TEAL_DARK} fontSize="13.5" fontWeight="700">{label}</text>
        </g>
      );
    }

    case 'circle-table-diameter': {
      return (
        <g>
          <circle cx={180} cy={110} r={74} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.2} />
          <line x1={106} y1={110} x2={254} y2={110} stroke={TEAL} strokeWidth={2.2} strokeDasharray="5 3" />
          <circle cx={180} cy={110} r={3} fill={NAVY} />
          <text x={180} y={101} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">d = 21 cm</text>
        </g>
      );
    }

    case 'circle-garden-circumference': {
      return (
        <g>
          <circle cx={180} cy={112} r={72} fill={TEAL_SOFT} stroke={TEAL} strokeWidth={2.8} />
          <line x1={180} y1={112} x2={252} y2={112} stroke={NAVY} strokeWidth={2} />
          <circle cx={180} cy={112} r={3} fill={NAVY} />
          <text x={216} y={104} textAnchor="middle" fill={TEAL_DARK} fontSize="13" fontWeight="700">r = ?</text>
          <text x={180} y={28} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">Circumference C = 62.8 m</text>
        </g>
      );
    }

    case 'semicircle-diameter': {
      return (
        <g>
          <path d="M 90 155 A 90 90 0 0 1 270 155 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <circle cx={180} cy={155} r={3} fill={NAVY} />
          <text x={180} y={177} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">d = 28 cm</text>
        </g>
      );
    }

    case 'quarter-circle-radius':
    case 'quarter-circle-perimeter': {
      const rText = kind === 'quarter-circle-radius' ? 'r = 14 cm' : 'r = 14 m';
      return (
        <g>
          <path d="M 120 175 L 120 55 A 120 120 0 0 1 240 175 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <RightAngleMarker x={120} y={175} dx={12} dy={-12} />
          <text x={180} y={196} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">{rText}</text>
          <text x={108} y={118} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="700">{rText}</text>
        </g>
      );
    }

    case 'two-pizzas-scale': {
      // r=10 -> R=20 (exact 1:2 radius ratio: 32px vs 64px)
      return (
        <g>
          <circle cx={96} cy={115} r={32} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <line x1={96} y1={115} x2={128} y2={115} stroke={TEAL} strokeWidth={2} />
          <circle cx={96} cy={115} r={2.5} fill={NAVY} />
          <text x={112} y={108} textAnchor="middle" fill={NAVY} fontSize="11.5" fontWeight="600">10 cm</text>
          <text x={96} y={172} textAnchor="middle" fill={SLATE} fontSize="12.5" fontWeight="600">Pizza A</text>

          <circle cx={246} cy={115} r={64} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <line x1={246} y1={115} x2={310} y2={115} stroke={TEAL_DARK} strokeWidth={2} />
          <circle cx={246} cy={115} r={2.5} fill={NAVY} />
          <text x={278} y={108} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">2r</text>
          <text x={246} y={196} textAnchor="middle" fill={SLATE} fontSize="12.5" fontWeight="600">Pizza B</text>
        </g>
      );
    }

    case 'annular-pond-path': {
      // Inner r = 7 -> 49px, Outer R = 10 -> 70px (exact 7:10 ratio)
      return (
        <g>
          <circle cx={175} cy={110} r={70} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <circle cx={175} cy={110} r={49} fill="#e0f2fe" stroke={NAVY} strokeWidth={2} />
          <circle cx={175} cy={110} r={2.5} fill={NAVY} />
          <line x1={175} y1={110} x2={224} y2={110} stroke={NAVY} strokeWidth={1.8} />
          <line x1={175} y1={110} x2={175} y2={40} stroke={TEAL_DARK} strokeWidth={1.8} strokeDasharray="4 3" />
          <text x={200} y={103} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="700">7 m</text>
          <text x={256} y={64} textAnchor="start" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Outer R = 10 m</text>
          <text x={175} y={135} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">Pond</text>
        </g>
      );
    }

    case 'cube-tank-litres':
    case 'cube-volume-sa': {
      const label = kind === 'cube-tank-litres' ? 'Volume = 729 Litres' : 'Volume = 1,000 cm³';
      return (
        <g>
          {/* Isometric-style clean cube */}
          <polygon points="130,85 215,85 215,170 130,170" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="130,85 162,55 247,55 215,85" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <polygon points="215,85 247,55 247,140 215,170" fill="#99f6e4" stroke={NAVY} strokeWidth={2} />
          <line x1={162} y1={55} x2={162} y2={140} stroke={SLATE} strokeWidth={1.2} strokeDasharray="4 4" />
          <line x1={130} y1={170} x2={162} y2={140} stroke={SLATE} strokeWidth={1.2} strokeDasharray="4 4" />
          <line x1={162} y1={140} x2={247} y2={140} stroke={SLATE} strokeWidth={1.2} strokeDasharray="4 4" />
          <text x={180} y={200} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">{label}</text>
          <text x={118} y={132} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700">s = ?</text>
        </g>
      );
    }

    case 'pool-percent-filled':
    case 'pool-pump-rate': {
      const isPercent = kind === 'pool-percent-filled';
      const dims = isPercent ? ['12 m', '5 m', '2 m'] : ['8 m', '6 m', '1.5 m'];
      return (
        <g>
          {/* Cuboid tank */}
          <polygon points="75,90 235,90 235,165 75,165" fill="#ffffff" stroke={NAVY} strokeWidth={2} />
          <polygon points="75,90 115,58 275,58 235,90" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="235,90 275,58 275,133 235,165" fill="#f8fafc" stroke={NAVY} strokeWidth={2} />
          {/* Water level for 75% filled */}
          {isPercent && (
            <>
              <polygon points="75,109 235,109 235,165 75,165" fill="#99f6e4" fillOpacity={0.75} stroke={TEAL} strokeWidth={1.5} />
              <polygon points="235,109 275,77 275,133 235,165" fill="#5eead4" fillOpacity={0.65} stroke={TEAL} strokeWidth={1.5} />
              <text x={155} y={142} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">75% Filled</text>
            </>
          )}
          {!isPercent && (
            <text x={155} y={132} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Pump: 120 L/min</text>
          )}
          <text x={155} y={186} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="600">{dims[0]}</text>
          <text x={266} y={156} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="600">{dims[1]}</text>
          <text x={64} y={132} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="600">{dims[2]}</text>
        </g>
      );
    }

    case 'cylinder-basic':
    case 'cylinder-reverse-height':
    case 'cylinder-half-filled': {
      const hText =
        kind === 'cylinder-basic'
          ? 'h = 15 cm'
          : kind === 'cylinder-reverse-height'
          ? 'h = ?'
          : 'h = 20 cm';
      return (
        <g>
          {/* Cylinder body */}
          <path d="M 130 55 L 130 165 A 50 16 0 0 0 230 165 L 230 55" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          {kind === 'cylinder-half-filled' && (
            <>
              <path d="M 130 110 L 130 165 A 50 16 0 0 0 230 165 L 230 110 Z" fill="#99f6e4" fillOpacity={0.8} />
              <ellipse cx={180} cy={110} rx={50} ry={14} fill="#5eead4" fillOpacity={0.65} stroke={TEAL_DARK} strokeWidth={1.5} />
            </>
          )}
          <ellipse cx={180} cy={55} rx={50} ry={16} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={180} cy={165} rx={50} ry={16} fill="none" stroke={SLATE} strokeWidth={1.3} strokeDasharray="4 4" />
          <line x1={180} y1={55} x2={230} y2={55} stroke={TEAL_DARK} strokeWidth={2} />
          <circle cx={180} cy={55} r={2.5} fill={NAVY} />
          <text x={205} y={48} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="700">
            {kind === 'cylinder-reverse-height' ? 'r = 5 cm' : 'r = 7 cm'}
          </text>
          <text x={242} y={115} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="700">{hText}</text>
          {kind === 'cylinder-reverse-height' && (
            <text x={180} y={202} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Volume = 1,570 cm³</text>
          )}
          {kind === 'cylinder-half-filled' && (
            <text x={180} y={202} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Half Capacity (50%)</text>
          )}
        </g>
      );
    }

    case 'cone-cylinder-pair': {
      return (
        <g>
          {/* Cylinder */}
          <path d="M 65 60 L 65 160 A 42 13 0 0 0 149 160 L 149 60" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={107} cy={60} rx={42} ry={13} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <text x={107} y={190} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">V = 924 cm³</text>
          <text x={107} y={114} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">r, h</text>

          {/* Cone */}
          <path d="M 250 60 L 208 160 A 42 13 0 0 0 292 160 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <line x1={250} y1={60} x2={250} y2={160} stroke={TEAL_DARK} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={250} y1={160} x2={292} y2={160} stroke={NAVY} strokeWidth={1.6} />
          <text x={250} y={190} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Same r, h · V = ?</text>
        </g>
      );
    }

    case 'two-cubes-scale': {
      return (
        <g>
          {/* Small cube (s = 6 -> 44px) */}
          <polygon points="70,120 114,120 114,164 70,164" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="70,120 88,104 132,104 114,120" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <polygon points="114,120 132,104 132,148 114,164" fill="#99f6e4" stroke={NAVY} strokeWidth={2} />
          <text x={92} y={185} textAnchor="middle" fill={NAVY} fontSize="12.5" fontWeight="600">Cube A (6 cm)</text>

          {/* Large cube (S = 12 -> 88px exact 2x) */}
          <polygon points="180,76 268,76 268,164 180,164" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="180,76 212,46 300,46 268,76" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <polygon points="268,76 300,46 300,134 268,164" fill="#99f6e4" stroke={NAVY} strokeWidth={2} />
          <text x={224} y={185} textAnchor="middle" fill={NAVY} fontSize="12.5" fontWeight="600">Cube B (2 × 6 cm)</text>
        </g>
      );
    }

    case 'cone-double-radius': {
      return (
        <g>
          {/* Cylinder r */}
          <path d="M 65 65 L 65 160 A 34 11 0 0 0 133 160 L 133 65" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={99} cy={65} rx={34} ry={11} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <text x={99} y={184} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">r, h · V = 600 cm³</text>

          {/* Cone 2r (radius 68px) */}
          <path d="M 245 65 L 177 160 A 68 15 0 0 0 313 160 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <line x1={245} y1={65} x2={245} y2={160} stroke={TEAL_DARK} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={245} y1={160} x2={313} y2={160} stroke={NAVY} strokeWidth={1.6} />
          <text x={278} y={153} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">2r</text>
          <text x={245} y={184} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">h · V = ?</text>
        </g>
      );
    }

    case 'inscribed-square-circle': {
      // Circle r = 74, inscribed square side = 74 * sqrt(2) ≈ 104.65
      const r = 74;
      const halfSide = r / Math.SQRT2;
      const cx = 180;
      const cy = 110;
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <rect
            x={cx - halfSide}
            y={cy - halfSide}
            width={halfSide * 2}
            height={halfSide * 2}
            fill="#ffffff"
            stroke={NAVY}
            strokeWidth={2}
          />
          <line
            x1={cx - halfSide}
            y1={cy + halfSide}
            x2={cx + halfSide}
            y2={cy - halfSide}
            stroke={TEAL_DARK}
            strokeWidth={2.2}
            strokeDasharray="5 3"
          />
          <text x={cx} y={cy - 6} textAnchor="middle" fill={TEAL_DARK} fontSize="13" fontWeight="700">d = 14 cm</text>
        </g>
      );
    }

    case 'three-circles-rect': {
      // 3 tangent circles of r=44 (d=88), total length 264 -> x=48 to 312
      return (
        <g>
          <rect x={48} y={56} width={264} height={88} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.2} />
          {[92, 180, 268].map((cx) => (
            <circle key={cx} cx={cx} cy={100} r={44} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          ))}
          <line x1={48} y1={164} x2={312} y2={164} stroke={NAVY} strokeWidth={1.6} />
          <line x1={48} y1={157} x2={48} y2={171} stroke={NAVY} strokeWidth={1.6} />
          <line x1={312} y1={157} x2={312} y2={171} stroke={NAVY} strokeWidth={1.6} />
          <text x={180} y={184} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">Length = 36 cm</text>
        </g>
      );
    }

    case 'semicircle-cutout': {
      // R=7 (98px), r=3.5 (49px)
      return (
        <g>
          <path d="M 82 155 A 98 98 0 0 1 278 155 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <path d="M 131 155 A 49 49 0 0 1 229 155 Z" fill="#ffffff" stroke={NAVY} strokeWidth={2} strokeDasharray="5 3" />
          <circle cx={180} cy={155} r={3} fill={NAVY} />
          <text x={204} y={146} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">r = 3.5 cm</text>
          <text x={180} y={177} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">Large radius R = 7 cm</text>
        </g>
      );
    }

    case 'cone-basic':
    case 'cone-reverse-height': {
      const hText = kind === 'cone-basic' ? 'h = 12 cm' : 'h = ?';
      return (
        <g>
          <path d="M 180 35 L 122 158 A 58 17 0 0 0 238 158 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <ellipse cx={180} cy={158} rx={58} ry={17} fill="none" stroke={SLATE} strokeWidth={1.3} strokeDasharray="4 4" />
          <line x1={180} y1={35} x2={180} y2={158} stroke={TEAL_DARK} strokeWidth={2} strokeDasharray="5 3" />
          <line x1={180} y1={158} x2={238} y2={158} stroke={NAVY} strokeWidth={2} />
          <RightAngleMarker x={180} y={158} dx={10} dy={-10} />
          <text x={209} y={150} textAnchor="middle" fill={NAVY} fontSize="12.5" fontWeight="700">r = 7 cm</text>
          <text x={166} y={110} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="700">{hText}</text>
          {kind === 'cone-reverse-height' && (
            <text x={180} y={196} textAnchor="middle" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Volume = 308 cm³</text>
          )}
        </g>
      );
    }

    case 'sphere-diameter':
    case 'sphere-reverse': {
      const label = kind === 'sphere-diameter' ? 'd = 12 cm' : 'Volume = 38,808 cm³ · d = ?';
      return (
        <g>
          <circle cx={180} cy={106} r={70} fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.2} />
          <ellipse cx={180} cy={106} rx={70} ry={20} fill="none" stroke={TEAL} strokeWidth={1.6} strokeDasharray="5 4" />
          <line x1={110} y1={106} x2={250} y2={106} stroke={NAVY} strokeWidth={2} />
          <circle cx={180} cy={106} r={3} fill={NAVY} />
          <text x={180} y={200} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">{label}</text>
        </g>
      );
    }

    case 'rect-prism':
    case 'rect-prism-reverse': {
      const isRev = kind === 'rect-prism-reverse';
      return (
        <g>
          <polygon points="85,85 225,85 225,155 85,155" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="85,85 125,52 265,52 225,85" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <polygon points="225,85 265,52 265,122 225,155" fill="#99f6e4" stroke={NAVY} strokeWidth={2} />
          <text x={155} y={176} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">
            {isRev ? '12 cm' : '10 cm'}
          </text>
          <text x={256} y={148} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="700">
            {isRev ? '8 cm' : '6 cm'}
          </text>
          <text x={72} y={125} textAnchor="end" fill={TEAL_DARK} fontSize="13" fontWeight="700">
            {isRev ? 'h = ?' : '4 cm'}
          </text>
          {isRev && (
            <text x={180} y={202} textAnchor="middle" fill={NAVY} fontSize="12.5" fontWeight="700">Volume = 480 cm³</text>
          )}
        </g>
      );
    }

    case 'triangular-prism': {
      return (
        <g>
          {/* Back triangle */}
          <polygon points="150,42 150,122 220,122" fill={TEAL_SOFT} stroke={SLATE} strokeWidth={1.4} strokeDasharray="4 4" />
          {/* Top slanted face & right face */}
          <polygon points="95,88 150,42 220,122 165,168" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <polygon points="95,168 95,88 150,42 150,122" fill="#99f6e4" stroke={NAVY} strokeWidth={1.6} />
          {/* Front right triangle (legs 8 high, 6 wide -> 80px high, 70px wide) */}
          <polygon points="95,88 95,168 165,168" fill="#ffffff" stroke={NAVY} strokeWidth={2.2} />
          <RightAngleMarker x={95} y={168} dx={11} dy={-11} />
          <text x={130} y={187} textAnchor="middle" fill={NAVY} fontSize="12.5" fontWeight="700">6 cm</text>
          <text x={82} y={132} textAnchor="end" fill={NAVY} fontSize="12.5" fontWeight="700">8 cm</text>
          <text x={138} y={120} textAnchor="start" fill={NAVY} fontSize="12" fontWeight="700">10 cm</text>
          <text x={208} y={154} textAnchor="start" fill={TEAL_DARK} fontSize="12.5" fontWeight="700">Length = 10 cm</text>
        </g>
      );
    }

    case 'cylinder-vs-cone': {
      return (
        <g>
          {/* Taller Cylinder h=18 -> 130px */}
          <path d="M 62 45 L 62 175 A 38 11 0 0 0 138 175 L 138 45" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={100} cy={45} rx={38} ry={11} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <text x={100} y={198} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">r = 7 cm, h = 18 cm</text>

          {/* Shorter Cone h=9 -> 65px */}
          <path d="M 255 110 L 217 175 A 38 11 0 0 0 293 175 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <line x1={255} y1={110} x2={255} y2={175} stroke={TEAL_DARK} strokeWidth={1.6} strokeDasharray="4 3" />
          <text x={255} y={198} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">r = 7 cm, h = 9 cm</text>
        </g>
      );
    }

    case 'ladder-slide': {
      return (
        <g>
          <line x1={70} y1={185} x2={300} y2={185} stroke={SLATE} strokeWidth={2.5} />
          <line x1={110} y1={28} x2={110} y2={185} stroke={NAVY} strokeWidth={4} />
          {/* Position 1 (x=9 -> 90px, h=12 -> 120px) */}
          <line x1={110} y1={65} x2={200} y2={185} stroke={NAVY} strokeWidth={3} strokeDasharray="5 4" />
          {/* Position 2 (x=12 -> 120px, h=9 -> 90px) */}
          <line x1={110} y1={95} x2={230} y2={185} stroke={TEAL} strokeWidth={3.5} />
          <RightAngleMarker x={110} y={185} dx={11} dy={-11} />
          <text x={155} y={204} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="600">9 m → +3 m</text>
          <text x={96} y={76} textAnchor="end" fill={TEAL_DARK} fontSize="12" fontWeight="700">Drop = ?</text>
          <text x={210} y={130} textAnchor="start" fill={NAVY} fontSize="12.5" fontWeight="700">15 m ladder</text>
        </g>
      );
    }

    case 'water-transfer': {
      return (
        <g>
          {/* Full Cylinder */}
          <path d="M 48 56 L 48 164 A 34 10 0 0 0 116 164 L 116 56" fill="#99f6e4" stroke={NAVY} strokeWidth={2} />
          <ellipse cx={82} cy={56} rx={34} ry={10} fill="#5eead4" stroke={NAVY} strokeWidth={2} />
          <text x={82} y={188} textAnchor="middle" fill={NAVY} fontSize="11.5" fontWeight="600">r = 7, h = 18 cm</text>

          {/* Arrow */}
          <path d="M 134 110 L 172 110 M 164 103 L 172 110 L 164 117" fill="none" stroke={TEAL_DARK} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

          {/* Rectangular tank */}
          <polygon points="190,66 296,66 296,164 190,164" fill="#ffffff" stroke={NAVY} strokeWidth={2} />
          <polygon points="190,106 296,106 296,164 190,164" fill="#99f6e4" fillOpacity={0.75} stroke={TEAL} strokeWidth={1.6} />
          <polygon points="190,66 218,44 324,44 296,66" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <polygon points="296,66 324,44 324,142 296,164" fill="#f8fafc" stroke={NAVY} strokeWidth={2} />
          <text x={243} y={140} textAnchor="middle" fill={TEAL_DARK} fontSize="12" fontWeight="700">Depth = ?</text>
          <text x={256} y={188} textAnchor="middle" fill={NAVY} fontSize="11.5" fontWeight="600">22 × 14 × 15 cm</text>
        </g>
      );
    }

    case 'triangle-converse-8-15-17': {
      // Proportional 8 : 15 : 17 -> legs 76px & 142.5px (deliberately do NOT draw a 90° marker since student must prove it!)
      return (
        <g>
          <polygon points="90,165 255,165 90,77" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.2} />
          <text x={172} y={185} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">15 cm</text>
          <text x={76} y={124} textAnchor="end" fill={NAVY} fontSize="13" fontWeight="700">8 cm</text>
          <text x={184} y={110} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="700">17 cm</text>
          <text x={180} y={208} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">(Angles not assumed; prove using side lengths)</text>
        </g>
      );
    }

    case 'semicircle-two-inner': {
      // Large R=14 -> 112px; two small r=7 -> 56px each
      return (
        <g>
          <path d="M 68 158 A 112 112 0 0 1 292 158 Z" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          <path d="M 68 158 A 56 56 0 0 1 180 158 Z" fill="#ffffff" stroke={NAVY} strokeWidth={2} />
          <path d="M 180 158 A 56 56 0 0 1 292 158 Z" fill="#ffffff" stroke={NAVY} strokeWidth={2} />
          <circle cx={180} cy={158} r={3} fill={NAVY} />
          <text x={124} y={145} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">r = 7 cm</text>
          <text x={236} y={145} textAnchor="middle" fill={SLATE} fontSize="11.5" fontWeight="600">r = 7 cm</text>
          <text x={180} y={182} textAnchor="middle" fill={NAVY} fontSize="13" fontWeight="700">Large Semicircle Radius R = 14 cm</text>
        </g>
      );
    }

    case 'cylinder-hemisphere': {
      return (
        <g>
          {/* Hemisphere top r=46 */}
          <path d="M 134 90 A 46 46 0 0 1 226 90" fill={TEAL_FILL} stroke={NAVY} strokeWidth={2.2} />
          {/* Cylinder body h=10 -> 66px */}
          <path d="M 134 90 L 134 158 A 46 14 0 0 0 226 158 L 226 90" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2.2} />
          <ellipse cx={180} cy={90} rx={46} ry={12} fill="none" stroke={TEAL_DARK} strokeWidth={1.6} strokeDasharray="4 3" />
          <line x1={180} y1={90} x2={226} y2={90} stroke={NAVY} strokeWidth={1.8} />
          <circle cx={180} cy={90} r={2.5} fill={NAVY} />
          <text x={203} y={83} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="700">r = 7 cm</text>
          <text x={238} y={128} textAnchor="start" fill={NAVY} fontSize="13" fontWeight="700">h = 10 cm</text>
        </g>
      );
    }

    case 'two-cans-comparison': {
      return (
        <g>
          {/* Can A (r=7 -> 28px, h=10 -> 70px) */}
          <path d="M 68 85 L 68 155 A 28 9 0 0 0 124 155 L 124 85" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={96} cy={85} rx={28} ry={9} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <text x={96} y={182} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="700">Can A: r = 7, h = 10 cm</text>

          {/* Can B (r=14 -> 56px, h=10 -> 70px) */}
          <path d="M 196 85 L 196 155 A 56 14 0 0 0 308 155 L 308 85" fill={TEAL_SOFT} stroke={NAVY} strokeWidth={2} />
          <ellipse cx={252} cy={85} rx={56} ry={14} fill={TEAL_FILL} stroke={NAVY} strokeWidth={2} />
          <text x={252} y={182} textAnchor="middle" fill={NAVY} fontSize="12" fontWeight="700">Can B: r = 14, h = 10 cm</text>
        </g>
      );
    }

    default:
      return null;
  }
}

export const MathDiagram: React.FC<MathDiagramProps> = ({ diagram }) => {
  return (
    <figure className="my-4 rounded-xl border border-teal-200/80 bg-white p-4">
      <div className="flex justify-center">
        <svg
          viewBox="0 0 360 220"
          className="w-full max-w-[420px] h-auto select-none"
          role="img"
          aria-label={diagram.caption}
        >
          {renderDiagramBody(diagram.kind)}
        </svg>
      </div>
      <figcaption className="mt-2 text-center text-xs font-medium text-slate-600">
        {diagram.caption}
      </figcaption>
    </figure>
  );
};
