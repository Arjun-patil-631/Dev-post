import React, { useEffect, useState } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { AiCoachPanel } from './components/AiCoachPanel';
import { HeaderBar } from './components/HeaderBar';
import { MethodologyView } from './components/MethodologyView';
import { OperatorProfiler } from './components/OperatorProfiler';
import { RoundTimeline } from './components/RoundTimeline';
import { UtilityLab } from './components/UtilityLab';
import { GRID_MOCK_MATCHES } from './data/gridMockData';
import { loadGridTelemetry } from './services/gridDataProvider';
import type {
  GridDataMode,
  MapMatchData,
  MapName,
  NavTab,
  TeamId,
  TeamSide,
} from './types/esports';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('map-lab');
  const [selectedMap, setSelectedMap] = useState<MapName>('Ascent');
  const [selectedTeam, setSelectedTeam] = useState<TeamId | 'ALL'>('ALL');
  const [selectedSide, setSelectedSide] = useState<TeamSide | 'ALL'>('ALL');

  const [requestedMode, setRequestedMode] = useState<GridDataMode>('mock');
  const [effectiveMode, setEffectiveMode] = useState<GridDataMode>('mock');
  const [matches, setMatches] = useState<Record<MapName, MapMatchData>>(
    GRID_MOCK_MATCHES
  );
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [fallbackBanner, setFallbackBanner] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchTelemetry() {
      setIsLoadingData(true);
      const result = await loadGridTelemetry(requestedMode);
      if (cancelled) return;

      setMatches(result.matches);
      setEffectiveMode(result.mode);
      setFallbackBanner(result.fallbackReason ?? null);
      setIsLoadingData(false);
    }

    void fetchTelemetry();
    return () => {
      cancelled = true;
    };
  }, [requestedMode]);

  const currentMatch = matches[selectedMap];

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100">
      <HeaderBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        dataMode={requestedMode}
        effectiveMode={effectiveMode}
        onToggleDataMode={setRequestedMode}
        isLoadingData={isLoadingData}
        seriesId={currentMatch.seriesId}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {/* Graceful Fallback Toast / Banner for Live GRID API */}
        {fallbackBanner && (
          <div
            role="status"
            className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{fallbackBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setFallbackBanner(null)}
              className="rounded p-1 text-amber-300 hover:bg-amber-500/20"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Active Module */}
        {activeTab === 'map-lab' && (
          <UtilityLab
            selectedMap={selectedMap}
            onSelectMap={setSelectedMap}
            matchData={currentMatch}
            selectedTeam={selectedTeam}
            onSelectTeam={setSelectedTeam}
            selectedSide={selectedSide}
            onSelectSide={setSelectedSide}
          />
        )}

        {activeTab === 'operator-profiler' && (
          <OperatorProfiler
            selectedMap={selectedMap}
            onSelectMap={setSelectedMap}
            matchData={currentMatch}
          />
        )}

        {activeTab === 'round-timeline' && (
          <RoundTimeline
            selectedMap={selectedMap}
            onSelectMap={setSelectedMap}
            matchData={currentMatch}
          />
        )}

        {activeTab === 'ai-coach' && (
          <AiCoachPanel
            selectedMap={selectedMap}
            onSelectMap={setSelectedMap}
            matchData={currentMatch}
            selectedTeam={selectedTeam}
            selectedSide={selectedSide}
          />
        )}

        {activeTab === 'methodology' && (
          <MethodologyView
            selectedMap={selectedMap}
            matchData={currentMatch}
          />
        )}
      </main>
    </div>
  );
};

export default App;
