import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { usePlayer } from "@/hooks/usePlayer";
import type { PlayerStats } from "@/types";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Clock, Shield, Target, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: boolean;
}

function StatCard({ label, value, icon, accent }: StatCardProps) {
  return (
    <div
      className={`bg-card border rounded-lg p-4 ${accent ? "border-accent/40" : "border-border"}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
          {label}
        </span>
        <span className={`${accent ? "text-accent" : "text-muted-foreground"}`}>
          {icon}
        </span>
      </div>
      <div
        className={`text-2xl font-display font-bold stat-num ${accent ? "text-accent" : "text-foreground"}`}
      >
        {value}
      </div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted-foreground font-body">{label}</span>
      <span className="text-sm font-mono font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}

function formatTOI(minutes: number) {
  const m = Math.floor(minutes);
  const s = Math.round((minutes - m) * 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function PlayerPage() {
  const { id } = useParams({ from: "/player/$id" });
  const { data: ranked, isLoading } = usePlayer(id);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-8 w-32 mb-8" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {(["goals", "assists", "plusMinus", "toi"] as const).map((key) => (
            <Skeleton key={key} className="h-24 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-lg" />
      </div>
    );
  }

  if (!ranked) {
    return (
      <div
        className="max-w-4xl mx-auto px-4 py-16 text-center"
        data-ocid="player-not-found"
      >
        <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-display font-bold text-foreground mb-2">
          Player Not Found
        </h2>
        <p className="text-muted-foreground font-body mb-6">
          This player isn't in the top 50 this season.
        </p>
        <Link to="/" className="text-primary hover:underline font-body">
          ← Back to Leaderboard
        </Link>
      </div>
    );
  }

  const { player, stats, rank } = ranked;

  const getRankLabel = () => {
    if (rank === 1) return "🥇 #1 Scorer";
    if (rank === 2) return "🥈 #2 Scorer";
    if (rank === 3) return "🥉 #3 Scorer";
    return `#${rank} Scorer`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero band */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150 mb-6 font-body"
            data-ocid="back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Leaderboard
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            {/* Avatar */}
            <div className="w-20 h-20 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
              <span className="text-3xl font-display font-bold text-primary stat-num">
                {player.jerseyNumber}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-1">
                <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">
                  {player.name}
                </h1>
                {rank <= 3 && (
                  <Badge className="bg-accent/20 text-accent border-accent/40 text-xs font-mono">
                    {getRankLabel()}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge
                  variant="outline"
                  className="font-mono text-sm border-border"
                >
                  {player.team}
                </Badge>
                <span className="text-muted-foreground font-mono text-sm">
                  {player.position}
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  ·
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  Age {player.age}
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  ·
                </span>
                <span className="text-muted-foreground font-body text-sm">
                  {player.nationality}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-mono mt-1">
                2025-26 Season · {stats.gamesPlayed} GP
              </p>
            </div>

            <div className="text-right shrink-0">
              <div className="text-5xl font-display font-bold text-accent stat-num">
                {stats.points}
              </div>
              <div className="text-sm text-muted-foreground font-mono uppercase tracking-wider">
                Points
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
          data-ocid="key-stats"
        >
          <StatCard
            label="Goals"
            value={stats.goals}
            icon={<Target className="w-4 h-4" />}
            accent
          />
          <StatCard
            label="Assists"
            value={stats.assists}
            icon={<Zap className="w-4 h-4" />}
          />
          <StatCard
            label="+/-"
            value={
              stats.plusMinus > 0 ? `+${stats.plusMinus}` : stats.plusMinus
            }
            icon={<Shield className="w-4 h-4" />}
          />
          <StatCard
            label="TOI/G"
            value={formatTOI(stats.timeOnIcePerGame)}
            icon={<Clock className="w-4 h-4" />}
          />
        </motion.div>

        {/* Full stat breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-6"
          data-ocid="full-stats"
        >
          <div className="bg-card border border-border rounded-lg p-5">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
              Scoring
            </h3>
            <StatRow label="Goals" value={stats.goals} />
            <StatRow label="Assists" value={stats.assists} />
            <StatRow label="Points" value={stats.points} />
            <StatRow
              label="Game-Winning Goals"
              value={stats.gameWinningGoals}
            />
            <StatRow label="Overtime Goals" value={stats.overtimeGoals ?? 0} />
            <StatRow label="Shots on Goal" value={stats.shots} />
            <StatRow
              label="Shooting %"
              value={`${stats.shootingPct.toFixed(1)}%`}
            />
          </div>
          <div className="bg-card border border-border rounded-lg p-5">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3 uppercase tracking-wider">
              Special Teams
            </h3>
            <StatRow label="Power Play Goals" value={stats.powerPlayGoals} />
            <StatRow
              label="Power Play Assists"
              value={stats.powerPlayAssists}
            />
            <StatRow label="Power Play Points" value={stats.powerPlayPoints} />
            <StatRow
              label="Short-Handed Goals"
              value={stats.shortHandedGoals}
            />
            <StatRow label="Penalty Minutes" value={stats.penaltyMinutes} />
            <StatRow
              label="Time on Ice / Game"
              value={formatTOI(stats.timeOnIcePerGame)}
            />
          </div>
        </motion.div>

        {/* Back CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-6 border-t border-border flex items-center justify-between"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-150 font-body"
            data-ocid="footer-back-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Leaderboard
          </Link>
          <div className="text-xs text-muted-foreground font-mono">
            Ranked #{rank} of 50 scorers
          </div>
        </motion.div>
      </div>
    </div>
  );
}
