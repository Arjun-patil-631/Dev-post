import React from 'react';
import {
  Activity,
  Bot,
  Crosshair,
  Database,
  FileCode2,
  Map as MapIcon,
  Radio,
  Timer,
} from 'lucide-react';
import type { GridDataMode, NavTab } from '../types/esports';

interface HeaderBarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  dataMode: GridDataMode;
  effectiveMode: GridDataMode;
  onToggleDataMode: (mode: GridDataMode) => void;
  isLoadingData: boolean;
  seriesId: string;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'map-lab', label: '1. Tactical Map & Utility Lab', icon: MapIcon },
  { id: 'operator-profiler', label: '2. Operator & Sniper Profiler', icon: Crosshair },
  { id: 'round-timeline', label: '3. Match Round Timeline', icon: Timer },
  { id: 'ai-coach', label: '4. AI Coach Insights', icon: Bot },
  { id: 'methodology', label: '5. Workflow & Methodology', icon: FileCode2 },
];

export const HeaderBar: React.FC<HeaderBarProps> = ({
  activeTab,
  onSelectTab,
  dataMode,
  effectiveMode,
  onToggleDataMode,
  isLoadingData,
  seriesId,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B0F17]/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Top Row: Brand + Data Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#00AEEF]/40 bg-[#00AEEF]/10 shadow-[0_0_20px_rgba(0,174,239,0.18)]">
              <Activity className="h-5 w-5 text-[#00AEEF]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  SkyLine Sight
                </h1>
                <span className="rounded border border-[#00AEEF]/30 bg-[#00AEEF]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00AEEF]">
                  C9 x JetBrains 2026
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Cloud9 x JetBrains Tactical Intelligence ·{' '}
                <span className="font-mono text-slate-300">{seriesId}</span>
              </p>
            </div>
          </div>

          {/* Data Mode Switcher Pill */}
          <div className="flex items-center gap-3">
            <div
              className="flex items-center rounded-full border border-slate-800 bg-[#121826] p-1"
              role="group"
              aria-label="GRID Data Source Mode"
            >
              <button
                type="button"
                onClick={() => onToggleDataMode('mock')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  dataMode === 'mock'
                    ? 'bg-[#00AEEF]/20 text-[#00AEEF] ring-1 ring-[#00AEEF]/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                <span>Mock GRID Dataset (Loaded)</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleDataMode('live')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  dataMode === 'live'
                    ? effectiveMode === 'live'
                      ? 'bg-[#34A853]/20 text-[#34A853] ring-1 ring-[#34A853]/50'
                      : 'bg-[#FF4655]/15 text-[#FF4655] ring-1 ring-[#FF4655]/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Radio className={`h-3.5 w-3.5 ${isLoadingData ? 'animate-pulse' : ''}`} />
                <span>Live GRID API</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Navigation Tabs */}
        <nav
          className="-mb-px flex items-center gap-1 overflow-x-auto pb-0.5"
          aria-label="Primary Tactical Modules"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`group flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[#00AEEF] text-[#00AEEF]'
                    : 'border-transparent text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive ? 'text-[#00AEEF]' : 'text-slate-500 group-hover:text-slate-300'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
