import React from 'react';
import { MAP_LAYOUTS } from '../data/mapLayouts';
import type {
  KillEvent,
  MapName,
  OperatorHoldAngle,
  UtilityCategory,
  UtilityEvent,
} from '../types/esports';

interface TacticalMapSvgProps {
  map: MapName;
  utilities?: UtilityEvent[];
  selectedUtilityId?: string | null;
  onSelectUtility?: (utility: UtilityEvent) => void;
  operatorAngles?: OperatorHoldAngle[];
  selectedAngleId?: string | null;
  onSelectAngle?: (angle: OperatorHoldAngle) => void;
  killEvents?: KillEvent[];
  showHeatmap?: boolean;
  compact?: boolean;
}

const CATEGORY_COLORS: Record<UtilityCategory, string> = {
  Smoke: '#00AEEF',
  Recon: '#34A853',
  Flash: '#F59E0B',
  Molotov: '#FF4655',
};

function computeConePoints(angle: OperatorHoldAngle): string {
  const radCenter = (angle.sightlineAngleDeg * Math.PI) / 180;
  const halfSpread = ((angle.coneSpreadDeg / 2) * Math.PI) / 180;
  const x1 = angle.x + Math.cos(radCenter - halfSpread) * angle.sightlineLength;
  const y1 = angle.y + Math.sin(radCenter - halfSpread) * angle.sightlineLength;
  const x2 = angle.x + Math.cos(radCenter + halfSpread) * angle.sightlineLength;
  const y2 = angle.y + Math.sin(radCenter + halfSpread) * angle.sightlineLength;
  return `${angle.x},${angle.y} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

export const TacticalMapSvg: React.FC<TacticalMapSvgProps> = ({
  map,
  utilities = [],
  selectedUtilityId,
  onSelectUtility,
  operatorAngles = [],
  selectedAngleId,
  onSelectAngle,
  killEvents = [],
  showHeatmap = true,
  compact = false,
}) => {
  const layout = MAP_LAYOUTS[map];

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#090D14]">
      {/* Map Overlay Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#121826]/80 px-3.5 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00AEEF]" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            {layout.map} Tactical Vector
          </span>
          <span className="hidden text-[11px] text-slate-500 sm:inline">
            · {layout.subtitle}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
          <span>1000×1000 GRID</span>
        </div>
      </div>

      <svg
        viewBox="0 0 1000 1000"
        className={`w-full select-none ${compact ? 'max-h-[420px]' : 'max-h-[580px]'}`}
        role="img"
        aria-label={`${map} VALORANT tactical mini-map`}
      >
        <defs>
          <pattern id="grid-dots" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="#1E293B" />
          </pattern>
          <radialGradient id="heat-cyan" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00AEEF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heat-red" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF4655" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF4655" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heat-green" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34A853" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background Grid */}
        <rect width="1000" height="1000" fill="#090D14" />
        <rect width="1000" height="1000" fill="url(#grid-dots)" />

        {/* Connectors / Pathways */}
        <g stroke="#1E293B" strokeWidth="14" strokeLinecap="round" opacity="0.75">
          {layout.connectors.map((c, idx) => (
            <line key={idx} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2} />
          ))}
        </g>

        {/* Map Zones */}
        {layout.zones.map((zone) => {
          const isSite = zone.kind === 'site';
          const isSpawn = zone.kind === 'spawn';
          const fill = isSite
            ? '#132033'
            : isSpawn
              ? '#0F1522'
              : zone.kind === 'choke'
                ? '#151D2C'
                : '#111724';
          const stroke = isSite ? '#00AEEF' : isSpawn ? '#334155' : '#253248';

          return (
            <g key={zone.label}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.w}
                height={zone.h}
                rx={10}
                fill={fill}
                stroke={stroke}
                strokeWidth={isSite ? 2.5 : 1.5}
                strokeOpacity={isSite ? 0.65 : 0.8}
              />
              {isSite && zone.siteLetter && (
                <text
                  x={zone.x + zone.w / 2}
                  y={zone.y + zone.h / 2 + 18}
                  textAnchor="middle"
                  fill="#00AEEF"
                  fillOpacity="0.16"
                  fontSize="96"
                  fontWeight="800"
                  fontFamily="Inter, sans-serif"
                >
                  {zone.siteLetter}
                </text>
              )}
              <text
                x={zone.x + zone.w / 2}
                y={zone.y + 22}
                textAnchor="middle"
                fill={isSite ? '#7DD3FC' : '#64748B'}
                fontSize="13"
                fontWeight="700"
                letterSpacing="0.08em"
                fontFamily="JetBrains Mono, monospace"
              >
                {zone.label}
              </text>
            </g>
          );
        })}

        {/* Bind Teleporters */}
        {layout.teleporters?.map((tp) => (
          <g key={tp.label}>
            <circle
              cx={tp.x}
              cy={tp.y}
              r={22}
              fill="#00AEEF"
              fillOpacity="0.12"
              stroke="#00AEEF"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <text
              x={tp.x}
              y={tp.y + 4}
              textAnchor="middle"
              fill="#00AEEF"
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {tp.label}
            </text>
          </g>
        ))}

        {/* Optional Heatmap Glow Underlay */}
        {showHeatmap &&
          utilities.map((u) => (
            <circle
              key={`heat-${u.id}`}
              cx={u.targetX}
              cy={u.targetY}
              r={62}
              fill={
                u.category === 'Molotov'
                  ? 'url(#heat-red)'
                  : u.category === 'Recon'
                    ? 'url(#heat-green)'
                    : 'url(#heat-cyan)'
              }
            />
          ))}

        {/* Operator Sightline Cones */}
        {operatorAngles.map((angle) => {
          const isSelected = selectedAngleId === angle.id;
          const isC9 = angle.teamId === 'C9';
          const coneColor = isC9 ? '#00AEEF' : '#FF4655';

          return (
            <g
              key={angle.id}
              onClick={() => onSelectAngle?.(angle)}
              className="cursor-pointer"
            >
              <polygon
                points={computeConePoints(angle)}
                fill={coneColor}
                fillOpacity={isSelected ? 0.3 : 0.16}
                stroke={coneColor}
                strokeWidth={isSelected ? 2.5 : 1.2}
                strokeDasharray={isSelected ? undefined : '5 4'}
              />
              <circle
                cx={angle.x}
                cy={angle.y}
                r={isSelected ? 15 : 12}
                fill="#0B0F17"
                stroke={coneColor}
                strokeWidth={isSelected ? 3.5 : 2.5}
              />
              <text
                x={angle.x}
                y={angle.y + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                OP
              </text>
              <text
                x={angle.x}
                y={angle.y - 20}
                textAnchor="middle"
                fill={coneColor}
                fontSize="12"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                {angle.player} ({angle.holdFrequencyPct}%)
              </text>
            </g>
          );
        })}

        {/* Utility Cast Origin -> Target Trajectory & Pin */}
        {utilities.map((u) => {
          const color = CATEGORY_COLORS[u.category];
          const isSelected = selectedUtilityId === u.id;

          return (
            <g
              key={u.id}
              onClick={() => onSelectUtility?.(u)}
              className="cursor-pointer"
            >
              {/* Trajectory Line */}
              <line
                x1={u.originX}
                y1={u.originY}
                x2={u.targetX}
                y2={u.targetY}
                stroke={color}
                strokeWidth={isSelected ? 3 : 1.8}
                strokeDasharray="6 5"
                strokeOpacity={isSelected ? 0.95 : 0.55}
              />
              {/* Cast Origin Dot */}
              <circle
                cx={u.originX}
                cy={u.originY}
                r={isSelected ? 7 : 5}
                fill="#0B0F17"
                stroke={color}
                strokeWidth="2"
              />
              {/* Target Pin */}
              {isSelected && (
                <circle
                  cx={u.targetX}
                  cy={u.targetY}
                  r={24}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
              )}
              <circle
                cx={u.targetX}
                cy={u.targetY}
                r={isSelected ? 16 : 13}
                fill={color}
                fillOpacity={isSelected ? 0.95 : 0.82}
                stroke="#0B0F17"
                strokeWidth="2.5"
              />
              <text
                x={u.targetX}
                y={u.targetY + 4}
                textAnchor="middle"
                fill="#0B0F17"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                {u.category[0]}
              </text>
              <text
                x={u.targetX}
                y={u.targetY + 28}
                textAnchor="middle"
                fill="#E2E8F0"
                fontSize="11"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {u.conversionRate}%
              </text>
            </g>
          );
        })}

        {/* Kill Events */}
        {killEvents.map((k) => {
          const isC9 = k.killerTeam === 'C9';
          const color = k.isOperatorKill ? '#FF4655' : isC9 ? '#00AEEF' : '#94A3B8';
          return (
            <g key={k.id}>
              <line
                x1={k.x - 8}
                y1={k.y - 8}
                x2={k.x + 8}
                y2={k.y + 8}
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1={k.x + 8}
                y1={k.y - 8}
                x2={k.x - 8}
                y2={k.y + 8}
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text
                x={k.x}
                y={k.y - 13}
                textAnchor="middle"
                fill={color}
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {k.killer} {k.isOperatorKill ? '[OP]' : ''}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-[#121826]/70 px-3.5 py-2 text-[11px] text-slate-400">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00AEEF]" /> Smoke
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#34A853]" /> Recon
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" /> Flash
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF4655]" /> Molotov / Op
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          Click any pin or OP cone to inspect telemetry
        </span>
      </div>
    </div>
  );
};
