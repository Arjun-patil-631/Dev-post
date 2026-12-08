import React, { useMemo, useState } from 'react';
import {
  Clock,
  Crosshair,
  Flame,
  Filter,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { TacticalMapSvg } from './TacticalMapSvg';
import type {
  MapMatchData,
  MapName,
  RoundPhase,
  TeamId,
  TeamSide,
  UtilityCategory,
  UtilityEvent,
} from '../types/esports';

interface UtilityLabProps {
  selectedMap: MapName;
  onSelectMap: (map: MapName) => void;
  matchData: MapMatchData;
  selectedTeam: TeamId | 'ALL';
  onSelectTeam: (team: TeamId | 'ALL') => void;
  selectedSide: TeamSide | 'ALL';
  onSelectSide: (side: TeamSide | 'ALL') => void;
}

const MAPS: MapName[] = ['Ascent', 'Haven', 'Bind'];
const CATEGORIES: Array<UtilityCategory | 'ALL'> = [
  'ALL',
  'Smoke',
  'Recon',
  'Flash',
  'Molotov',
];
const PHASES: Array<RoundPhase | 'ALL'> = [
  'ALL',
  'Early Control',
  'Mid-Round Execute',
  'Post-Plant',
];

export const UtilityLab: React.FC<UtilityLabProps> = ({
  selectedMap,
  onSelectMap,
  matchData,
  selectedTeam,
  onSelectTeam,
  selectedSide,
  onSelectSide,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<UtilityCategory | 'ALL'>('ALL');
  const [phaseFilter, setPhaseFilter] = useState<RoundPhase | 'ALL'>('ALL');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [selectedUtility, setSelectedUtility] = useState<UtilityEvent | null>(
    matchData.utilities[0] ?? null
  );

  const filteredUtilities = useMemo(() => {
    return matchData.utilities.filter((u) => {
      if (selectedTeam !== 'ALL' && u.teamId !== selectedTeam) return false;
      if (selectedSide !== 'ALL' && u.side !== selectedSide) return false;
      if (categoryFilter !== 'ALL' && u.category !== categoryFilter) return false;
      if (phaseFilter !== 'ALL' && u.phase !== phaseFilter) return false;
      return true;
    });
  }, [matchData.utilities, selectedTeam, selectedSide, categoryFilter, phaseFilter]);

  const activeUtility = useMemo(() => {
    if (selectedUtility && filteredUtilities.some((u) => u.id === selectedUtility.id)) {
      return selectedUtility;
    }
    return filteredUtilities[0] ?? null;
  }, [selectedUtility, filteredUtilities]);

  const avgConversion = useMemo(() => {
    if (filteredUtilities.length === 0) return 0;
    const total = filteredUtilities.reduce((acc, u) => acc + u.conversionRate, 0);
    return Math.round(total / filteredUtilities.length);
  }, [filteredUtilities]);

  return (
    <div className="space-y-5">
      {/* Filter Toolbar */}
      <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <Filter className="h-3.5 w-3.5 text-[#00AEEF]" />
            <span>Tactical Telemetry Filters</span>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-slate-700 bg-slate-900 accent-[#00AEEF]"
            />
            <span>Density Heatmap Overlay</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {/* Map Selector */}
          <div>
            <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
              Map Pool
            </span>
            <div className="flex rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {MAPS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSelectMap(m)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    selectedMap === m
                      ? 'bg-[#00AEEF] text-[#0B0F17]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Team Selector */}
          <div>
            <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
              Roster Focus
            </span>
            <div className="flex rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {(['ALL', 'C9', 'OPPONENT'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onSelectTeam(t)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    selectedTeam === t
                      ? t === 'OPPONENT'
                        ? 'bg-[#FF4655] text-white'
                        : 'bg-[#00AEEF]/25 text-[#00AEEF]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t === 'ALL' ? 'Both' : t === 'C9' ? 'Cloud9' : 'Opponent'}
                </button>
              ))}
            </div>
          </div>

          {/* Side Selector */}
          <div>
            <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
              Side
            </span>
            <div className="flex rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {(['ALL', 'Attack', 'Defense'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSelectSide(s)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    selectedSide === s
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {s === 'ALL' ? 'All' : s}
                </button>
              ))}
            </div>
          </div>

          {/* Phase Selector */}
          <div>
            <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
              Round Phase Window
            </span>
            <select
              value={phaseFilter}
              onChange={(e) => setPhaseFilter(e.target.value as RoundPhase | 'ALL')}
              className="w-full rounded-lg border border-slate-800 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-slate-200 focus:border-[#00AEEF] focus:outline-none"
            >
              {PHASES.map((p) => (
                <option key={p} value={p}>
                  {p === 'ALL'
                    ? 'All Phases (0:00 – Post-Plant)'
                    : p === 'Early Control'
                      ? '0:00–0:25 Early Control'
                      : p === 'Mid-Round Execute'
                        ? '0:25–1:00 Mid-Round Execute'
                        : 'Post-Plant'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Ability Category Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800/70 pt-3">
          <span className="text-[11px] font-medium text-slate-400">Ability Type:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#00AEEF]/20 text-[#00AEEF] ring-1 ring-[#00AEEF]/50'
                  : 'bg-[#0B0F17] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Utility' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: SVG Map + Lineup & Timing Card */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TacticalMapSvg
            map={selectedMap}
            utilities={filteredUtilities}
            selectedUtilityId={activeUtility?.id ?? null}
            onSelectUtility={setSelectedUtility}
            showHeatmap={showHeatmap}
          />
        </div>

        <div className="space-y-4 lg:col-span-5">
          {/* KPI Strip */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#121826] p-3">
              <div className="text-[11px] text-slate-400">Filtered Casts</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
                {filteredUtilities.length}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#121826] p-3">
              <div className="text-[11px] text-slate-400">Avg Conversion</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#34A853]">
                {avgConversion}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#121826] p-3">
              <div className="text-[11px] text-slate-400">Match Score</div>
              <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#00AEEF]">
                {matchData.finalScore.c9}–{matchData.finalScore.opponent}
              </div>
            </div>
          </div>

          {/* Utility Lineup & Timing Inspector Card */}
          {activeUtility ? (
            <div className="rounded-xl border border-[#00AEEF]/30 bg-[#121826] p-4 shadow-[0_0_24px_rgba(0,174,239,0.06)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        activeUtility.teamId === 'C9'
                          ? 'bg-[#00AEEF]/20 text-[#00AEEF]'
                          : 'bg-[#FF4655]/20 text-[#FF4655]'
                      }`}
                    >
                      {activeUtility.teamId === 'C9' ? 'Cloud9' : 'Opponent'} ·{' '}
                      {activeUtility.side}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      Round {activeUtility.roundNumber}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-white">
                    {activeUtility.abilityName}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Cast by <span className="font-semibold text-slate-200">{activeUtility.player}</span> ({activeUtility.agent})
                  </p>
                </div>

                <div className="rounded-lg border border-[#34A853]/30 bg-[#34A853]/10 px-2.5 py-1.5 text-right">
                  <div className="text-[10px] font-medium uppercase text-[#34A853]">
                    Success
                  </div>
                  <div className="font-mono text-lg font-bold tabular-nums text-[#34A853]">
                    {activeUtility.conversionRate}%
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg border border-slate-800 bg-[#0B0F17] p-3 text-xs">
                <div className="flex items-center gap-2">
                  <Target className="h-3.5 w-3.5 text-[#00AEEF]" />
                  <div>
                    <div className="text-[10px] text-slate-500">Cast Origin</div>
                    <div className="font-semibold text-slate-200">
                      {activeUtility.originZone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Crosshair className="h-3.5 w-3.5 text-[#FF4655]" />
                  <div>
                    <div className="text-[10px] text-slate-500">Landing Zone</div>
                    <div className="font-semibold text-slate-200">
                      {activeUtility.targetZone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  <div>
                    <div className="text-[10px] text-slate-500">Timing Window</div>
                    <div className="font-mono font-semibold text-slate-200">
                      0:{String(activeUtility.timestampSec).padStart(2, '0')} ({activeUtility.phase})
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="h-3.5 w-3.5 text-[#34A853]" />
                  <div>
                    <div className="text-[10px] text-slate-500">Round Outcome</div>
                    <div className="font-semibold text-slate-200">
                      {activeUtility.roundWon ? 'Round Won' : 'Round Lost'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-2.5 text-xs">
                <div className="rounded-lg border border-slate-800/80 bg-[#0B0F17]/70 p-3">
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#00AEEF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Lineup & Execution Note</span>
                  </div>
                  <p className="leading-relaxed text-slate-300">
                    {activeUtility.lineupNote}
                  </p>
                </div>

                <div className="rounded-lg border border-[#FF4655]/25 bg-[#FF4655]/5 p-3">
                  <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#FF4655]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Counter-Utility Protocol</span>
                  </div>
                  <p className="leading-relaxed text-slate-300">
                    {activeUtility.counterAdvice}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-800 bg-[#121826] p-6 text-center text-xs text-slate-400">
              No utility events match the current filter combination. Try widening the phase or ability filter.
            </div>
          )}

          {/* Clickable List of Filtered Utility Events */}
          <div className="rounded-xl border border-slate-800 bg-[#121826] p-3">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Utility Cast Queue ({filteredUtilities.length})
            </div>
            <div className="max-h-[190px] space-y-1.5 overflow-y-auto pr-1">
              {filteredUtilities.map((u) => {
                const isSelected = activeUtility?.id === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedUtility(u)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'border-[#00AEEF]/60 bg-[#00AEEF]/10 text-white'
                        : 'border-slate-800/80 bg-[#0B0F17] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{u.abilityName}</div>
                      <div className="text-[11px] text-slate-400">
                        {u.player} ({u.agent}) · {u.originZone} → {u.targetZone}
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 font-mono text-xs font-bold tabular-nums text-[#34A853]">
                      {u.conversionRate}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
