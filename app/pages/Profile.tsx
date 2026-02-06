"use client";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/app/lib/auth";
import {
  getPlayerStats,
  getPlayerGameHistory,
  PlayerStats,
} from "@/app/lib/stats";
import {
  Trophy,
  Target,
  Minus,
  TrendingUp,
  TrendingDown,
  User,
  Calendar,
} from "lucide-react";

export default function Profile() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  if (isLoading || !user) {
    return (
      <Layout>
        <div className="container py-12 flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    );
  }

  // Get stats or create default for new users
  const stats: PlayerStats = getPlayerStats(user.id) || {
    id: user.id,
    username: user.username,
    wins: 0,
    losses: 0,
    draws: 0,
    gamesPlayed: 0,
    rating: 1200,
  };

  const gameHistory = getPlayerGameHistory(user.id);

  const winRate =
    stats.gamesPlayed > 0
      ? ((stats.wins / stats.gamesPlayed) * 100).toFixed(1)
      : "0";

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getResultStyle = (result: "win" | "loss" | "draw") => {
    const styles = {
      win: "text-foreground bg-secondary",
      loss: "text-muted-foreground bg-muted",
      draw: "text-muted-foreground bg-secondary/50",
    };
    return styles[result];
  };

  return (
    <Layout>
      <div className="container py-8">
        {/* Profile Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center">
              <span className="font-display text-2xl font-bold">
                {user.username.charAt(0)}
              </span>
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">
                {user.username}
              </h1>
              <p className="text-muted-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Member since{" "}
                {new Date(user.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Trophy className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="font-display text-3xl font-bold">{stats.rating}</p>
              <p className="text-sm text-muted-foreground">Rating</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="font-display text-3xl font-bold">{winRate}%</p>
              <p className="text-sm text-muted-foreground">Win Rate</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="font-display text-3xl font-bold">{stats.wins}</p>
              <p className="text-sm text-muted-foreground">Wins</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Minus className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <p className="font-display text-3xl font-bold">
                {stats.gamesPlayed}
              </p>
              <p className="text-sm text-muted-foreground">Games</p>
            </CardContent>
          </Card>
        </div>

        {/* Game History */}
        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Recent Games</h2>
          {gameHistory.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center">
                <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-display text-lg font-semibold mb-2">
                  No games yet
                </h3>
                <p className="text-muted-foreground">
                  Join an arena to start playing!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {gameHistory.map((game) => (
                <Card key={game.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getResultStyle(game.result)}`}
                        >
                          {game.result}
                        </div>
                        <div>
                          <p className="font-medium">vs {game.opponent}</p>
                          <p className="text-sm text-muted-foreground">
                            {game.timeControl}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium flex items-center gap-1 ${
                            game.ratingChange > 0
                              ? "text-foreground"
                              : game.ratingChange < 0
                                ? "text-muted-foreground"
                                : ""
                          }`}
                        >
                          {game.ratingChange > 0 ? (
                            <TrendingUp className="h-4 w-4" />
                          ) : game.ratingChange < 0 ? (
                            <TrendingDown className="h-4 w-4" />
                          ) : null}
                          {game.ratingChange > 0 ? "+" : ""}
                          {game.ratingChange}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(game.date)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
