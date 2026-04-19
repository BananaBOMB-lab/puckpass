import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useLiveGames, useTopScorers, useTrades } from "@/hooks/useTopScorers";
import type { SortColumn, SortDirection } from "@/types";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  Search,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";

const SKELETON_ROWS = Array.from({ length: 15 }, (_, i) => `sk-${i}`);
const TEAMS = [
  "All",
  "ANA",
  "ARI",
  "BOS",
  "BUF",
  "CAR",
  "CBJ",
  "CGY",
  "CHI",
  "COL",
  "DAL",
  "DET",
  "EDM",
  "FLA",
  "LAK",
  "MIN",
  "MTL",
  "NJD",
  "NSH",
  "NYI",
  "NYR",
  "OTT",
  "PHI",
  "PIT",
  "SEA",
  "SJS",
  "STL",
  "TBL",
  "TOR",
  "UTA",
  "VAN",
  "VGK",
  "WPG",
  "WSH",
];
const POSITIONS = ["All", "C", "LW", "RW", "D"];

function SortIcon({
  col,
  active,
  dir,
}: { col: SortColumn; active: SortColumn; dir: SortDirection }) {
  if (col !== active) return <ChevronUp className="w-3 h-3 opacity-20" />;
  return dir === "asc" ? (
    <ChevronUp className="w-3 h-3 text-accent" />
  ) : (
    <ChevronDown className="w-3 h-3 text-accent" />
  );
}

function getRankStyle(rank: number) {
  if (rank === 1)
    return "rank-gold font-bold w-8 h-8 rounded-full flex items-center justify-center text-sm";
  if (rank === 2)
    return "rank-silver font-bold w-8 h-8 rounded-full flex items-center justify-center text-sm";
  if (rank === 3)
    return "rank-bronze font-bold w-8 h-8 rounded-full flex items-center justify-center text-sm";
  return "text-muted-foreground stat-num w-8 h-8 flex items-center justify-center text-sm";
}

function LiveGamesBar() {
  const { data: games } = useLiveGames();
  const live = games?.filter((g) => g.status === "live") ?? [];
  const scheduled = games?.filter((g) => g.status === "scheduled") ?? [];
  const finished = games?.filter((g) => g.status === "final") ?? [];

  return (
    <div
      className="bg-card border-b border-border overflow-x-auto"
      data-ocid="live-games-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 py-2 min-w-max">
          <span className="text-xs text-muted-foreground font-mono mr-2 shrink-0">
            TODAY
          </span>
          {[...live, ...scheduled, ...finished].map((game) => (
            <div
              key={game.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-background border border-border shrink-0"
              data-ocid={`game-${game.id}`}
            >
              {game.status === "live" && <span className="live-dot shrink-0" />}
              <span className="font-mono text-xs font-medium">
                {game.awayTeam}
                {game.status !== "scheduled" && (
                  <span
                    className={
                      game.awayScore > game.homeScore
                        ? "text-foreground font-bold"
                        : "text-muted-foreground"
                    }
                  >
                    {" "}
                    {game.awayScore}
                  </span>
                )}
              </span>
              <span className="text-muted-foreground text-xs">@</span>
              <span className="font-mono text-xs font-medium">
                {game.homeTeam}
                {game.status !== "scheduled" && (
                  <span
                    className={
                      game.homeScore > game.awayScore
                        ? "text-foreground font-bold"
                        : "text-muted-foreground"
                    }
                  >
                    {" "}
                    {game.homeScore}
                  </span>
                )}
              </span>
              <span
                className={`text-xs font-mono ${
                  game.status === "live"
                    ? "text-green-400"
                    : game.status === "final"
                      ? "text-muted-foreground"
                      : "text-accent"
                }`}
              >
                {game.status === "live"
                  ? `P${game.period} ${game.timeRemaining}`
                  : game.status === "final"
                    ? "FINAL"
                    : game.startTime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TradesFeed() {
  const { data: trades } = useTrades();

  return (
    <div
      className="bg-card border border-border rounded-lg overflow-hidden"
      data-ocid="trades-feed"
    >
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <Zap className="w-4 h-4 text-accent" />
        <h3 className="font-display font-semibold text-sm text-foreground">
          Recent Trades
        </h3>
        <Badge
          variant="outline"
          className="ml-auto text-xs border-accent/40 text-accent/80"
        >
          LIVE
        </Badge>
      </div>
      <div className="divide-y divide-border">
        {(trades ?? []).map((trade, i) => (
          <motion.div
            key={trade.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="px-4 py-3"
            data-ocid={`trade-${trade.id}`}
          >
            <div className="flex items-start gap-2 mb-1">
              <span className="font-mono text-xs text-muted-foreground shrink-0">
                {trade.date}
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                <Badge variant="secondary" className="text-xs font-mono">
                  {trade.fromTeam}
                </Badge>
                <span className="text-xs text-muted-foreground">→</span>
                <Badge variant="secondary" className="text-xs font-mono">
                  {trade.toTeam}
                </Badge>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {trade.description}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {trade.playersFrom.map((p) => (
                <span
                  key={p}
                  className="text-xs text-primary bg-primary/10 px-1.5 py-0.5 rounded"
                >
                  {p}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function LeaderboardPage() {
  const { data: scorers, isLoading } = useTopScorers();
  const navigate = useNavigate({ from: "/" });
  const {
    sort,
    sortDir,
    team: teamFilter,
    position: posFilter,
    search,
  } = useSearch({ from: "/" });

  const sortCol = (sort ?? "rank") as SortColumn;
  const sortDirection = (sortDir ?? "asc") as SortDirection;

  function setSearch(value: string) {
    void navigate({ search: (prev) => ({ ...prev, search: value }) });
  }
  function setTeamFilter(value: string) {
    void navigate({ search: (prev) => ({ ...prev, team: value }) });
  }
  function setPosFilter(value: string) {
    void navigate({ search: (prev) => ({ ...prev, position: value }) });
  }

  const filtered = useMemo(() => {
    if (!scorers) return [];
    let result = scorers.filter((r) => {
      if (!r.player) return false;
      const matchSearch =
        !search ||
        r.player.name?.toLowerCase().includes(search.toLowerCase()) ||
        r.player.team?.toLowerCase().includes(search.toLowerCase());
      const matchTeam = teamFilter === "All" || r.player.team === teamFilter;
      const matchPos = posFilter === "All" || r.player.position === posFilter;
      return matchSearch && matchTeam && matchPos;
    });

    result = [...result].sort((a, b) => {
      let av: number | string = a.rank;
      let bv: number | string = b.rank;
      if (sortCol === "name") {
        av = a.player?.name ?? "";
        bv = b.player?.name ?? "";
      } else if (sortCol === "team") {
        av = a.player?.team ?? "";
        bv = b.player?.team ?? "";
      } else if (sortCol === "goals") {
        av = a.stats.goals;
        bv = b.stats.goals;
      } else if (sortCol === "assists") {
        av = a.stats.assists;
        bv = b.stats.assists;
      } else if (sortCol === "points") {
        av = a.stats.points;
        bv = b.stats.points;
      } else if (sortCol === "plusMinus") {
        av = a.stats.plusMinus;
        bv = b.stats.plusMinus;
      } else if (sortCol === "powerPlayGoals") {
        av = a.stats.powerPlayGoals;
        bv = b.stats.powerPlayGoals;
      } else if (sortCol === "shootingPct") {
        av = a.stats.shootingPct;
        bv = b.stats.shootingPct;
      } else if (sortCol === "gamesPlayed") {
        av = a.stats.gamesPlayed;
        bv = b.stats.gamesPlayed;
      }

      if (typeof av === "string" && typeof bv === "string") {
        return sortDirection === "asc"
          ? av.localeCompare(bv)
          : bv.localeCompare(av);
      }
      return sortDirection === "asc"
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });

    return result;
  }, [scorers, search, teamFilter, posFilter, sortCol, sortDirection]);

  function handleSort(col: SortColumn) {
    if (col === sortCol) {
      void navigate({
        search: (prev) => ({
          ...prev,
          sortDir: sortDirection === "asc" ? "desc" : "asc",
        }),
      });
    } else {
      void navigate({
        search: (prev) => ({
          ...prev,
          sort: col,
          sortDir: col === "rank" ? "asc" : "desc",
        }),
      });
    }
  }

  const COLS: { key: SortColumn; label: string; align?: string }[] = [
    { key: "rank", label: "Rank" },
    { key: "name", label: "Player" },
    { key: "team", label: "Team" },
    { key: "gamesPlayed", label: "GP", align: "right" },
    { key: "goals", label: "G", align: "right" },
    { key: "assists", label: "A", align: "right" },
    { key: "points", label: "PTS", align: "right" },
    { key: "plusMinus", label: "+/-", align: "right" },
    { key: "powerPlayGoals", label: "PPG", align: "right" },
    { key: "shootingPct", label: "S%", align: "right" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <LiveGamesBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-7 h-7 text-accent" />
            <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">
              NHL Top 50 Scorers
            </h1>
          </div>
          <p className="text-muted-foreground font-body">
            2025-26 Regular Season · Ranked by total points
          </p>
        </motion.div>

        <div className="flex gap-6">
          {/* Main leaderboard */}
          <div className="flex-1 min-w-0">
            {/* Filters */}
            <div
              className="flex flex-col sm:flex-row gap-3 mb-4"
              data-ocid="filter-bar"
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search player or team…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-card border-border font-body"
                  data-ocid="search-input"
                />
              </div>
              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="h-9 rounded-md border border-border bg-card text-foreground text-sm px-3 font-body focus:ring-1 focus:ring-ring"
                data-ocid="team-filter"
              >
                {TEAMS.map((t) => (
                  <option key={t} value={t}>
                    {t === "All" ? "All Teams" : t}
                  </option>
                ))}
              </select>
              <select
                value={posFilter}
                onChange={(e) => setPosFilter(e.target.value)}
                className="h-9 rounded-md border border-border bg-card text-foreground text-sm px-3 font-body focus:ring-1 focus:ring-ring"
                data-ocid="position-filter"
              >
                {POSITIONS.map((p) => (
                  <option key={p} value={p}>
                    {p === "All" ? "All Positions" : p}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground font-mono">
                  {filtered.length} players
                </span>
              </div>
            </div>

            {/* Table */}
            <div
              className="bg-card border border-border rounded-lg overflow-hidden shadow-card"
              data-ocid="leaderboard-table"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      {COLS.map((col) => (
                        <th
                          key={col.key}
                          scope="col"
                          className={`px-3 py-3 ${
                            col.align === "right" ? "text-right" : "text-left"
                          }`}
                          data-ocid={`col-${col.key}`}
                          aria-sort={
                            col.key === sortCol
                              ? sortDirection === "asc"
                                ? "ascending"
                                : "descending"
                              : "none"
                          }
                        >
                          <button
                            type="button"
                            className={`inline-flex items-center gap-1 font-mono text-xs text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors duration-150 select-none whitespace-nowrap w-full ${
                              col.align === "right"
                                ? "justify-end"
                                : "justify-start"
                            }`}
                            onClick={() => handleSort(col.key)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ")
                                handleSort(col.key);
                            }}
                          >
                            {col.label}
                            <SortIcon
                              col={col.key}
                              active={sortCol}
                              dir={sortDirection}
                            />
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading
                      ? SKELETON_ROWS.map((skId) => (
                          <tr key={skId} className="border-b border-border/50">
                            {COLS.map((c) => (
                              <td key={c.key} className="px-3 py-2.5">
                                <Skeleton className="h-4 w-full" />
                              </td>
                            ))}
                          </tr>
                        ))
                      : filtered.map((row, i) => (
                          <motion.tr
                            key={row.player?.id ?? i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: Math.min(i * 0.015, 0.5) }}
                            className={`border-b border-border/40 row-hover cursor-pointer ${
                              row.rank <= 3
                                ? "bg-accent/5"
                                : i % 2 === 0
                                  ? ""
                                  : "bg-muted/20"
                            }`}
                            onClick={() => {
                              if (!row.player?.id) return;
                              void navigate({
                                to: "/player/$id",
                                params: { id: row.player.id },
                              });
                            }}
                            data-ocid={`row-${row.player?.id ?? i}`}
                          >
                            {/* Rank */}
                            <td className="px-3 py-2.5">
                              <div className={getRankStyle(row.rank)}>
                                {row.rank}
                              </div>
                            </td>
                            {/* Player */}
                            <td className="px-3 py-2.5">
                              <Link
                                to="/player/$id"
                                params={{ id: row.player?.id ?? "" }}
                                className="flex items-center gap-2.5 group"
                                onClick={(e) => e.stopPropagation()}
                                data-ocid={`player-link-${row.player?.id ?? i}`}
                              >
                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-mono text-primary shrink-0 border border-primary/30">
                                  {row.player?.jerseyNumber}
                                </div>
                                <div className="min-w-0">
                                  <div className="font-body font-semibold text-foreground group-hover:text-primary transition-colors duration-150 truncate">
                                    {row.player?.name}
                                  </div>
                                  <div className="text-xs text-muted-foreground font-mono">
                                    {row.player?.position}
                                  </div>
                                </div>
                              </Link>
                            </td>
                            {/* Team */}
                            <td className="px-3 py-2.5">
                              <Badge
                                variant="outline"
                                className="font-mono text-xs border-border"
                              >
                                {row.player?.team}
                              </Badge>
                            </td>
                            {/* Stats */}
                            <td className="px-3 py-2.5 text-right stat-num text-muted-foreground">
                              {row.stats.gamesPlayed}
                            </td>
                            <td className="px-3 py-2.5 text-right stat-num">
                              {row.stats.goals}
                            </td>
                            <td className="px-3 py-2.5 text-right stat-num">
                              {row.stats.assists}
                            </td>
                            <td className="px-3 py-2.5 text-right">
                              <span
                                className={`stat-num font-bold ${row.rank <= 3 ? "text-accent" : "text-foreground"}`}
                              >
                                {row.stats.points}
                              </span>
                            </td>
                            <td
                              className={`px-3 py-2.5 text-right stat-num ${
                                row.stats.plusMinus > 0
                                  ? "text-green-400"
                                  : row.stats.plusMinus < 0
                                    ? "text-destructive"
                                    : "text-muted-foreground"
                              }`}
                            >
                              {row.stats.plusMinus > 0
                                ? `+${row.stats.plusMinus}`
                                : row.stats.plusMinus}
                            </td>
                            <td className="px-3 py-2.5 text-right stat-num text-muted-foreground">
                              {row.stats.powerPlayGoals}
                            </td>
                            <td className="px-3 py-2.5 text-right stat-num text-muted-foreground">
                              {row.stats.shootingPct.toFixed(1)}%
                            </td>
                          </motion.tr>
                        ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar: trades */}
          <div className="hidden xl:block w-72 shrink-0">
            <TradesFeed />
          </div>
        </div>
      </div>
    </div>
  );
}
