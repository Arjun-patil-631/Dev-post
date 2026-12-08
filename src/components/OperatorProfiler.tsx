import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Crosshair,
  Eye,
  Shield,
  Timer,
  TrendingUp,
} from 'lucide-react';
import { TacticalMapSvg } from './TacticalMapSvg';
import type {
  EconomyState,
  MapMatchData,
  MapName,
  OperatorHoldAngle,
} from '../types/esports';

interface OperatorProfilerProps {
  selectedMap: MapName;
  onSelectMap: (map: MapName) => void;
  matchData: MapMatchData;
}

const ECONOMY_STATES: Array<EconomyState | 'ALL'> = [
  'ALL',
  'Full Buy',
  'Force / Glass Cannon',
  'Save / Retake',
];

export const OperatorProfiler: React.FC<OperatorProfilerProps> = ({
  selectedMap,
  onSelectMap,
  matchData,
}) => {
  const profiles = matchData.operatorProfiles;
  const [selectedPlayer, setSelectedPlayer] = useState<string>(
    profiles[0]?.player ?? ''
  );
  const [economyFilter, setEconomyFilter] = useState<EconomyState | 'ALL'>('ALL');
  const [selectedAngle, setSelectedAngle] = useState<OperatorHoldAngle | null>(null);

  const activeProfile = useMemo(() => {
    return profiles.find((p) => p.player === selectedPlayer) ?? profiles[0];
  }, [profiles, selectedPlayer]);

  const filteredAngles = useMemo(() => {
    if (!activeProfile) return [];
    if (economyFilter === 'ALL') return activeProfile.preferredAngles;
    return activeProfile.preferredAngles.filter(
      (a) => a.economyState === economyFilter
    );
  }, [activeProfile, economyFilter]);

  const activeAngle = useMemo(() => {
    if (selectedAngle && filteredAngles.some((a) => a.id === selectedAngle.id)) {
      return selectedAngle;
    }
    return filteredAngles[0] ?? null;
  }, [selectedAngle, filteredAngles]);

  if (!activeProfile) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#121826] p-8 text-center text-sm text-slate-400">
        No Operator telemetry found for {selectedMap}.
      </div>
    );
  }

  const isC9 = activeProfile.teamId === 'C9';

  return (
    <div className="space-y-5">
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#121826] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <span className="mb-1 block text-[11px] font-medium text-slate-400">
              Map Pool
            </span>
            <div className="flex rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {(['Ascent', 'Haven', 'Bind'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onSelectMap(m)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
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

          <div>
            <span className="mb-1 block text-[11px] font-medium text-slate-400">
              Primary AWPer / Operator
            </span>
            <div className="flex rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
              {profiles.map((prof) => (
                <button
                  key={prof.player}
                  type="button"
                  onClick={() => setSelectedPlayer(prof.player)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeProfile.player === prof.player
                      ? prof.teamId === 'C9'
                        ? 'bg-[#00AEEF]/25 text-[#00AEEF]'
                        : 'bg-[#FF4655]/25 text-[#FF4655]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {prof.player} ({prof.teamId === 'C9' ? 'C9' : 'OPP'})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <span className="mb-1 block text-[11px] font-medium text-slate-400">
            Economy State Filter
          </span>
          <div className="flex flex-wrap rounded-lg border border-slate-800 bg-[#0B0F17] p-1">
            {ECONOMY_STATES.map((eco) => (
              <button
                key={eco}
                type="button"
                onClick={() => setEconomyFilter(eco)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  economyFilter === eco
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {eco}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Sightline Cone Map */}
        <div className="lg:col-span-7">
          <TacticalMapSvg
            map={selectedMap}
            operatorAngles={filteredAngles}
            selectedAngleId={activeAngle?.id ?? null}
            onSelectAngle={setSelectedAngle}
            showHeatmap={false}
          />
        </div>

        {/* Right: Metrics & Counter-Strats */}
        <div className="space-y-4 lg:col-span-5">
          {/* Player Identity & Key KPIs */}
          <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      isC9
                        ? 'bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'bg-[#FF4655]/20 text-[#FF4655]'
                    }`}
                  >
                    {activeProfile.teamName}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {activeProfile.agent}
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {activeProfile.player} — Sniper Tendency Profile
                </h3>
              </div>
              <Crosshair
                className={`h-7 w-7 ${isC9 ? 'text-[#00AEEF]' : 'text-[#FF4655]'}`}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-2.5">
                <div className="text-[10px] text-slate-400">First-Blood Duel</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#34A853]">
                  {activeProfile.openingDuelRatePct}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-2.5">
                <div className="text-[10px] text-slate-400">Defense Op Pick</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#00AEEF]">
                  {activeProfile.defensePickRatePct}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-2.5">
                <div className="text-[10px] text-slate-400">Attack Op Pick</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-200">
                  {activeProfile.attackPickRatePct}%
                </div>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-2.5">
                <div className="text-[10px] text-slate-400">Avg Rotation</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-amber-400">
                  {activeProfile.avgRotationSec}s
                </div>
              </div>
            </div>

            {/* Economy Breakdown Bars */}
            <div className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <TrendingUp className="h-3.5 w-3.5 text-[#00AEEF]" />
                <span>Economy State Operator Usage & Duel Win %</span>
              </div>
              {activeProfile.economyBreakdown.map((item) => (
                <div key={item.economyState} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-300">
                      {item.economyState}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-400">
                      Pick {item.pickRatePct}% · Win {item.duelWinRatePct}% · FB{' '}
                      {item.firstBloodPct}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#0B0F17]">
                    <div
                      className={`h-full rounded-full ${
                        isC9 ? 'bg-[#00AEEF]' : 'bg-[#FF4655]'
                      }`}
                      style={{ width: `${item.duelWinRatePct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Hold Angle Inspector */}
          {activeAngle && (
            <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <Eye className="h-3.5 w-3.5 text-[#00AEEF]" />
                  <span>Hold Angle Sightline Inspector</span>
                </div>
                <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {activeAngle.economyState}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-white">
                {activeAngle.zone}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {activeAngle.notes}
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs">
                <div className="rounded bg-[#0B0F17] p-2">
                  <div className="text-[10px] text-slate-500">Hold Freq</div>
                  <div className="font-bold text-white">
                    {activeAngle.holdFrequencyPct}%
                  </div>
                </div>
                <div className="rounded bg-[#0B0F17] p-2">
                  <div className="text-[10px] text-slate-500">Duel Win</div>
                  <div className="font-bold text-[#34A853]">
                    {activeAngle.duelWinRatePct}%
                  </div>
                </div>
                <div className="rounded bg-[#0B0F17] p-2">
                  <div className="text-[10px] text-slate-500">Rotate Time</div>
                  <div className="flex items-center gap-1 font-bold text-amber-400">
                    <Timer className="h-3 w-3" />
                    {activeAngle.rotationTimeSec}s
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Counter-Strat Recommendations */}
          <div className="rounded-xl border border-[#FF4655]/30 bg-[#121826] p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF4655]">
              <AlertTriangle className="h-4 w-4" />
              <span>Counter-Strat Recommendations</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {activeProfile.counterStrats.map((strat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-lg border border-slate-800/80 bg-[#0B0F17] p-2.5"
                >
                  <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00AEEF]" />
                  <span>{strat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
