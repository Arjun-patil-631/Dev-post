export type MapName = 'Ascent' | 'Haven' | 'Bind';

export type TeamSide = 'Attack' | 'Defense';

export type TeamId = 'C9' | 'OPPONENT';

export type UtilityCategory = 'Smoke' | 'Recon' | 'Flash' | 'Molotov';

export type RoundPhase = 'Early Control' | 'Mid-Round Execute' | 'Post-Plant';

export type BuyType = 'Pistol' | 'Eco' | 'Bonus' | 'Full Buy';

export type EconomyState = 'Full Buy' | 'Force / Glass Cannon' | 'Save / Retake';

export type WinCondition =
  | 'Elimination'
  | 'Spike Detonated'
  | 'Spike Defused'
  | 'Time Expired';

export type AgentName =
  | 'Jett'
  | 'Omen'
  | 'Sova'
  | 'Killjoy'
  | 'KAY/O'
  | 'Cypher'
  | 'Viper'
  | 'Raze';

export interface RosterPlayer {
  ign: string;
  role: 'Duelist' | 'Controller' | 'Initiator' | 'Sentinel';
  agent: AgentName;
  isPrimaryOperator?: boolean;
}

export interface UtilityEvent {
  id: string;
  map: MapName;
  roundNumber: number;
  teamId: TeamId;
  side: TeamSide;
  player: string;
  agent: AgentName;
  abilityName: string;
  category: UtilityCategory;
  phase: RoundPhase;
  timestampSec: number;
  /** Normalized 0..1000 SVG coordinate space */
  originX: number;
  originY: number;
  originZone: string;
  targetX: number;
  targetY: number;
  targetZone: string;
  /** Conversion / round impact percentage (0-100) */
  conversionRate: number;
  roundWon: boolean;
  lineupNote: string;
  counterAdvice: string;
}

export interface OperatorHoldAngle {
  id: string;
  map: MapName;
  player: string;
  teamId: TeamId;
  side: TeamSide;
  economyState: EconomyState;
  zone: string;
  x: number;
  y: number;
  /** Angle in degrees (0 = right, 90 = down, 180 = left, 270 = up) */
  sightlineAngleDeg: number;
  sightlineLength: number;
  coneSpreadDeg: number;
  holdFrequencyPct: number;
  firstBloodRatePct: number;
  duelWinRatePct: number;
  rotationTimeSec: number;
  notes: string;
}

export interface OperatorEconomySplit {
  economyState: EconomyState;
  pickRatePct: number;
  duelWinRatePct: number;
  firstBloodPct: number;
}

export interface OperatorPlayerProfile {
  player: string;
  teamId: TeamId;
  teamName: string;
  agent: AgentName;
  totalOpRounds: number;
  attackPickRatePct: number;
  defensePickRatePct: number;
  openingDuelRatePct: number;
  avgRotationSec: number;
  economyBreakdown: OperatorEconomySplit[];
  preferredAngles: OperatorHoldAngle[];
  counterStrats: string[];
}

export interface KillEvent {
  id: string;
  roundNumber: number;
  timestampSec: number;
  killer: string;
  killerTeam: TeamId;
  killerWeapon: string;
  victim: string;
  victimTeam: TeamId;
  x: number;
  y: number;
  zone: string;
  isFirstBlood: boolean;
  isOperatorKill: boolean;
}

export interface RoundTelemetry {
  roundNumber: number;
  map: MapName;
  attackingTeam: TeamId;
  winningTeam: TeamId;
  winCondition: WinCondition;
  spikePlantedSite: 'A' | 'B' | 'C' | null;
  c9BuyType: BuyType;
  opponentBuyType: BuyType;
  c9CreditsAvg: number;
  opponentCreditsAvg: number;
  operatorPresent: boolean;
  operatorPlayer: string | null;
  operatorTeam: TeamId | null;
  operatorSide: TeamSide | null;
  summaryNote: string;
}

export interface MapMatchData {
  map: MapName;
  seriesId: string;
  tournament: string;
  date: string;
  c9Roster: RosterPlayer[];
  opponentName: string;
  opponentRoster: RosterPlayer[];
  finalScore: {
    c9: number;
    opponent: number;
  };
  rounds: RoundTelemetry[];
  utilities: UtilityEvent[];
  killEvents: KillEvent[];
  operatorProfiles: OperatorPlayerProfile[];
}

export type GridDataMode = 'mock' | 'live';

export interface DataProviderResult {
  mode: GridDataMode;
  matches: Record<MapName, MapMatchData>;
  fallbackReason?: string;
  latencyMs: number;
  seriesCount: number;
}

export type NavTab =
  | 'map-lab'
  | 'operator-profiler'
  | 'round-timeline'
  | 'ai-coach'
  | 'methodology';
