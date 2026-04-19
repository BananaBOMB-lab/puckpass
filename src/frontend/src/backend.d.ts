import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PlayerId = bigint;
export interface Player {
    id: PlayerId;
    name: string;
    team: string;
    jerseyNumber: bigint;
    stats: PlayerStats;
    position: Position;
}
export interface PlayerStats {
    plusMinus: bigint;
    gameWinningGoals: bigint;
    shotsOnGoal: bigint;
    gamesPlayed: bigint;
    assists: bigint;
    shootingPercentage: number;
    overtimeGoals: bigint;
    powerPlayAssists: bigint;
    goals: bigint;
    penaltyMinutes: bigint;
    powerPlayGoals: bigint;
    shortHandedGoals: bigint;
    points: bigint;
    shortHandedAssists: bigint;
}
export enum Position {
    LeftWing = "LeftWing",
    Center = "Center",
    RightWing = "RightWing",
    Defense = "Defense",
    Goalie = "Goalie"
}
export interface backendInterface {
    getPlayer(id: PlayerId): Promise<Player | null>;
    getTopScorers(): Promise<Array<Player>>;
}
