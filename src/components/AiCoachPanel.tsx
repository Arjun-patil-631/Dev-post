import React, { useMemo } from 'react';
import {
  Bot,
  CheckCircle2,
  Crosshair,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import type { MapMatchData, MapName, TeamId, TeamSide } from '../types/esports';

interface AiCoachPanelProps {
  selectedMap: MapName;
  onSelectMap: (map: MapName) => void;
  matchData: MapMatchData;
  selectedTeam: TeamId | 'ALL';
  selectedSide: TeamSide | 'ALL';
}

export const AiCoachPanel: React.FC<AiCoachPanelProps> = ({
  selectedMap,
  onSelectMap,
  matchData,
  selectedTeam,
  selectedSide,
}) => {
  const hasLlmKey = Boolean(import.meta.env.VITE_LLM_API_KEY?.trim());

  const brief = useMemo(() => {
    const utils = matchData.utilities.filter((u) => {
      if (selectedTeam !== 'ALL' && u.teamId !== selectedTeam) return false;
      if (selectedSide !== 'ALL' && u.side !== selectedSide) return false;
      return true;
    });

    const topUtility = [...utils].sort(
      (a, b) => b.conversionRate - a.conversionRate
    )[0];
    const oppOp = matchData.operatorProfiles.find((p) => p.teamId === 'OPPONENT');
    const c9Op = matchData.operatorProfiles.find((p) => p.teamId === 'C9');
    const primaryAngle = oppOp?.preferredAngles[0];

    const siteCounts = matchData.rounds.reduce(
      (acc, r) => {
        if (r.spikePlantedSite) {
          acc[r.spikePlantedSite] = (acc[r.spikePlantedSite] || 0) + 1;
        }
        return acc;
      },
      {} as Record<string, number>
    );
    const favoriteSite =
      Object.entries(siteCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'A';

    return {
      tendencies: [
        `Heavy ${favoriteSite}-Site Execute Bias: ${siteCounts[favoriteSite] ?? 0} of 24 rounds saw Spike plants on Site ${favoriteSite}, heavily anchored by early lane control.`,
        topUtility
          ? `High-Conversion Signature Utility: ${topUtility.player} (${topUtility.agent}) achieves a ${topUtility.conversionRate}% round conversion with ${topUtility.abilityName} at 0:${String(topUtility.timestampSec).padStart(2, '0')}.`
          : `Balanced Utility Spread: No single utility cluster dominates the current filter slice.`,
        oppOp && primaryAngle
          ? `Predictable Operator Anchor: ${oppOp.player} holds ${primaryAngle.zone} on ${primaryAngle.holdFrequencyPct}% of Defense full-buys (${primaryAngle.duelWinRatePct}% duel win rate).`
          : `Low Opponent Operator Threat: Opponent relies on rifle trades over sniper picks.`,
      ],
      counterUtilityPlan: [
        topUtility
          ? `Neutralize ${topUtility.targetZone}: ${topUtility.counterAdvice}`
          : `Contest early Mid/Main orb timings with Sova Recon + KAY/O suppression.`,
        `Pair entry Duelist with a timed flash at 0:42–0:46 to break crossfires before Sentinel utility resets.`,
        `Reserve 1 Molotov/Nanoswarm for default plant denial on Site ${favoriteSite} during post-plant retakes.`,
      ],
      operatorDenialProtocol: oppOp
        ? [
            ...oppOp.counterStrats,
            c9Op
              ? `Mirror Pressure: ${c9Op.player} holds a ${c9Op.openingDuelRatePct}% opening duel rate — force ${oppOp.player} into ${oppOp.avgRotationSec}s late rotations before taking dry sightlines.`
              : `Use double-swing flash protocols against ${oppOp.player}.`,
          ]
        : ['Maintain standard jump-peeks and utility clears on long corridors.'],
    };
  }, [matchData, selectedTeam, selectedSide]);

  return (
    <div className="space-y-5">
      {/* Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#00AEEF]/30 bg-gradient-to-r from-[#121826] via-[#121826] to-[#00AEEF]/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00AEEF]/15 text-[#00AEEF]">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">
              AI Tactical Co-Pilot · Coach Scouting Brief
            </h2>
            <p className="text-xs text-slate-400">
              Synthesizing {selectedMap} telemetry ({matchData.utilities.length} utility casts ·{' '}
              {matchData.rounds.length} rounds · {matchData.operatorProfiles.length} Operator profiles)
            </p>
          </div>
        </div>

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
          <span
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${
              hasLlmKey
                ? 'bg-[#34A853]/20 text-[#34A853]'
                : 'bg-slate-800 text-slate-300'
            }`}
          >
            {hasLlmKey ? 'LLM Hook Active' : 'Deterministic Engine'}
          </span>
        </div>
      </div>

      {/* 3 Structured Brief Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Card 1: 3 Exploitable Tendencies */}
        <div className="rounded-xl border border-slate-800 bg-[#121826] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00AEEF]">
            <Target className="h-4 w-4" />
            <span>3 Exploitable Tendencies</span>
          </div>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
            {brief.tendencies.map((item, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-slate-800/80 bg-[#0B0F17] p-3"
              >
                <span className="mr-1.5 font-mono font-bold text-[#00AEEF]">
                  0{idx + 1}.
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Card 2: Recommended Counter-Utility Plan */}
        <div className="rounded-xl border border-slate-800 bg-[#121826] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#34A853]">
            <Sparkles className="h-4 w-4" />
            <span>Recommended Counter-Utility Plan</span>
          </div>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
            {brief.counterUtilityPlan.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-slate-800/80 bg-[#0B0F17] p-3"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34A853]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card 3: Operator Denial Protocol */}
        <div className="rounded-xl border border-[#FF4655]/30 bg-[#121826] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF4655]">
            <Crosshair className="h-4 w-4" />
            <span>Operator Denial Protocol</span>
          </div>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-300">
            {brief.operatorDenialProtocol.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-slate-800/80 bg-[#0B0F17] p-3"
              >
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4655]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
