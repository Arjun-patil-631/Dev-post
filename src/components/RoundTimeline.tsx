import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  DollarSign,
  Flag,
  ShieldCheck,
} from 'lucide-react';
import { TacticalMapSvg } from './TacticalMapSvg';
import type { MapMatchData, MapName } from '../types/esports';

interface RoundTimelineProps {
  selectedMap: MapName;
  onSelectMap: (map: MapName) => void;
  matchData: MapMatchData;
}

export const RoundTimeline: React.FC<RoundTimelineProps> = ({
  selectedMap,
  onSelectMap,
  matchData,
}) => {
  const [selectedRoundNum, setSelectedRoundNum] = useState<number>(3);

  const currentRound = useMemo(() => {
    return (
      matchData.rounds.find((r) => r.roundNumber === selectedRoundNum) ??
      matchData.rounds[0]
    );
  }, [matchData.rounds, selectedRoundNum]);

  const roundUtilities = useMemo(() => {
    return matchData.utilities.filter((u) => u.roundNumber === selectedRoundNum);
  }, [matchData.utilities, selectedRoundNum]);

  const roundKills = useMemo(() => {
    return matchData.killEvents.filter((k) => k.roundNumber === selectedRoundNum);
  }, [matchData.killEvents, selectedRoundNum]);

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#121826] p-4">
        <div className="flex items-center gap-3">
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
          <div className="text-xs text-slate-400">
            Final Score:{' '}
            <span className="font-mono font-bold text-[#00AEEF]">
              C9 {matchData.finalScore.c9}
            </span>{' '}
            –{' '}
            <span className="font-mono font-bold text-[#FF4655]">
              {matchData.finalScore.opponent} OPP
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={selectedRoundNum <= 1}
            onClick={() => setSelectedRoundNum((r) => Math.max(1, r - 1))}
            className="rounded-lg border border-slate-800 bg-[#0B0F17] p-1.5 text-slate-300 hover:border-slate-700 disabled:opacity-40"
            aria-label="Previous Round"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[90px] text-center font-mono text-xs font-bold text-white">
            Round {selectedRoundNum} / 24
          </span>
          <button
            type="button"
            disabled={selectedRoundNum >= 24}
            onClick={() => setSelectedRoundNum((r) => Math.min(24, r + 1))}
            className="rounded-lg border border-slate-800 bg-[#0B0F17] p-1.5 text-slate-300 hover:border-slate-700 disabled:opacity-40"
            aria-label="Next Round"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal 24-Round Scrubber */}
      <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
        <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
          <span>Half 1 (C9 Attack · R1–R12)</span>
          <span>Half 2 (C9 Defense · R13–R24)</span>
        </div>

        <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12 lg:grid-cols-24">
          {matchData.rounds.map((r) => {
            const isSelected = r.roundNumber === selectedRoundNum;
            const c9Won = r.winningTeam === 'C9';
            return (
              <button
                key={r.roundNumber}
                type="button"
                onClick={() => setSelectedRoundNum(r.roundNumber)}
                className={`relative flex flex-col items-center rounded-lg border px-1 py-2 text-center transition-all ${
                  isSelected
                    ? 'border-[#00AEEF] bg-[#00AEEF]/15 ring-2 ring-[#00AEEF]/40'
                    : c9Won
                      ? 'border-[#00AEEF]/30 bg-[#0B0F17] hover:border-[#00AEEF]/60'
                      : 'border-[#FF4655]/30 bg-[#0B0F17] hover:border-[#FF4655]/60'
                }`}
              >
                <span className="font-mono text-[10px] font-bold text-slate-300">
                  {r.roundNumber}
                </span>
                <span
                  className={`mt-1 h-1.5 w-4 rounded-full ${
                    c9Won ? 'bg-[#00AEEF]' : 'bg-[#FF4655]'
                  }`}
                />
                <span className="mt-1 font-mono text-[9px] text-slate-500">
                  {r.spikePlantedSite ?? '—'}
                </span>
                {r.operatorPresent && (
                  <span
                    className="mt-0.5 rounded bg-amber-500/20 px-1 font-mono text-[8px] font-bold text-amber-400"
                    title="Operator Present"
                  >
                    OP
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Round Detail + Map State */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TacticalMapSvg
            map={selectedMap}
            utilities={roundUtilities}
            killEvents={roundKills}
            showHeatmap={false}
          />
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                Round {currentRound.roundNumber} Telemetry
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                  currentRound.winningTeam === 'C9'
                    ? 'bg-[#00AEEF]/20 text-[#00AEEF]'
                    : 'bg-[#FF4655]/20 text-[#FF4655]'
                }`}
              >
                {currentRound.winningTeam === 'C9' ? 'Cloud9 Win' : 'Opponent Win'}
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-slate-200">
              {currentRound.summaryNote}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#34A853]" />
                  <span>Win Condition</span>
                </div>
                <div className="mt-1 font-semibold text-white">
                  {currentRound.winCondition}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Flag className="h-3.5 w-3.5 text-[#00AEEF]" />
                  <span>Spike Site</span>
                </div>
                <div className="mt-1 font-semibold text-white">
                  {currentRound.spikePlantedSite
                    ? `Site ${currentRound.spikePlantedSite} Planted`
                    : 'No Spike Plant'}
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <DollarSign className="h-3.5 w-3.5 text-[#00AEEF]" />
                  <span>Cloud9 Economy</span>
                </div>
                <div className="mt-1 font-mono font-semibold text-white">
                  {currentRound.c9BuyType} ({currentRound.c9CreditsAvg}¤)
                </div>
              </div>

              <div className="rounded-lg border border-slate-800 bg-[#0B0F17] p-3">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <DollarSign className="h-3.5 w-3.5 text-[#FF4655]" />
                  <span>Opponent Economy</span>
                </div>
                <div className="mt-1 font-mono font-semibold text-white">
                  {currentRound.opponentBuyType} ({currentRound.opponentCreditsAvg}¤)
                </div>
              </div>
            </div>

            {currentRound.operatorPresent && (
              <div className="mt-3 flex items-center justify-between rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs">
                <div className="flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-amber-400" />
                  <span className="font-semibold text-amber-200">
                    Operator Active: {currentRound.operatorPlayer} (
                    {currentRound.operatorTeam} · {currentRound.operatorSide})
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Round Events Feed */}
          <div className="rounded-xl border border-slate-800 bg-[#121826] p-4">
            <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Captured Round Events ({roundUtilities.length} Utility · {roundKills.length} Kills)
            </h4>
            {roundUtilities.length === 0 && roundKills.length === 0 ? (
              <p className="text-xs text-slate-500">
                Standard macro round — select highlighted rounds (e.g., R3, R5, R9, R15, R18) to inspect granular utility trajectories and Operator duels on the map.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {roundUtilities.map((u) => (
                  <div
                    key={u.id}
                    className="rounded-lg border border-slate-800 bg-[#0B0F17] p-2.5"
                  >
                    <span className="font-mono text-[#00AEEF]">
                      0:{String(u.timestampSec).padStart(2, '0')}
                    </span>{' '}
                    · <span className="font-semibold text-white">{u.player}</span> cast{' '}
                    <span className="text-slate-200">{u.abilityName}</span> (
                    {u.conversionRate}% conv.)
                  </div>
                ))}
                {roundKills.map((k) => (
                  <div
                    key={k.id}
                    className="rounded-lg border border-[#FF4655]/30 bg-[#FF4655]/5 p-2.5"
                  >
                    <span className="font-mono text-[#FF4655]">
                      0:{String(k.timestampSec).padStart(2, '0')}
                    </span>{' '}
                    · <span className="font-semibold text-white">{k.killer}</span>{' '}
                    eliminated <span className="text-slate-300">{k.victim}</span> with{' '}
                    <span className="font-mono text-amber-400">{k.killerWeapon}</span> at{' '}
                    {k.zone}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
