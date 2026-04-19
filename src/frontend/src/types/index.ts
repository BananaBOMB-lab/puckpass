export type Position = "C" | "LW" | "RW" | "D" | "G";

export interface Player {
  id: string;
  name: string;
  team: string;
  teamCity: string;
  position: Position;
  jerseyNumber: number;
  nationality: string;
  age: number;
  imageUrl?: string;
}

export interface PlayerStats {
  playerId: string;
  season: string;
  gamesPlayed: number;
  goals: number;
  assists: number;
  points: number;
  plusMinus: number;
  penaltyMinutes: number;
  powerPlayGoals: number;
  powerPlayAssists: number;
  powerPlayPoints: number;
  shortHandedGoals: number;
  gameWinningGoals: number;
  overtimeGoals?: number;
  shots: number;
  shootingPct: number;
  timeOnIcePerGame: number;
}

export interface RankedPlayer {
  rank: number;
  player: Player;
  stats: PlayerStats;
}

export interface LiveGame {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  period: number;
  timeRemaining: string;
  status: "scheduled" | "live" | "final";
  startTime: string;
}

export interface Trade {
  id: string;
  date: string;
  fromTeam: string;
  toTeam: string;
  playersFrom: string[];
  playersTo: string[];
  picks: string[];
  description: string;
}

export type SortColumn =
  | "rank"
  | "name"
  | "team"
  | "goals"
  | "assists"
  | "points"
  | "plusMinus"
  | "powerPlayGoals"
  | "shootingPct"
  | "gamesPlayed";

export type SortDirection = "asc" | "desc";
