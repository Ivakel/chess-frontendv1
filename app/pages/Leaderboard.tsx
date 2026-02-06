import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { getLeaderboard } from "@/app/lib/stats";
import { Trophy, Medal, Award } from "lucide-react";

export default function Leaderboard() {
  const leaderboard = getLeaderboard();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5" />;
      case 2:
        return <Medal className="h-5 w-5" />;
      case 3:
        return <Award className="h-5 w-5" />;
      default:
        return null;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-foreground text-background";
      case 2:
        return "bg-secondary text-foreground";
      case 3:
        return "bg-muted text-foreground";
      default:
        return "bg-transparent text-muted-foreground";
    }
  };

  return (
    <Layout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground mt-1">
            Top players ranked by rating
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {leaderboard.slice(0, 3).map((player, i) => (
            <Card
              key={player.id}
              className={`${i === 0 ? "md:order-2" : i === 1 ? "md:order-1" : "md:order-3"} ${
                i === 0 ? "border-foreground/30" : ""
              }`}
            >
              <CardContent className="p-6 text-center">
                <div
                  className={`inline-flex items-center justify-center h-12 w-12 rounded-full mb-4 ${getRankStyle(i + 1)}`}
                >
                  {getRankIcon(i + 1) || (
                    <span className="font-display font-bold">{i + 1}</span>
                  )}
                </div>
                <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3">
                  <span className="font-display text-xl font-bold">
                    {player.username.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {player.username}
                </h3>
                <p className="text-2xl font-bold mt-2">{player.rating}</p>
                <div className="flex justify-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span>{player.wins}W</span>
                  <span>{player.losses}L</span>
                  <span>{player.draws}D</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Leaderboard */}
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-secondary/50 text-sm font-medium text-muted-foreground">
                <div className="col-span-1">#</div>
                <div className="col-span-5">Player</div>
                <div className="col-span-2 text-center">Rating</div>
                <div className="col-span-2 text-center hidden sm:block">
                  Games
                </div>
                <div className="col-span-2 text-center">W/L/D</div>
              </div>
              {leaderboard.map((player, i) => (
                <div
                  key={player.id}
                  className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-secondary/30 transition-colors"
                >
                  <div className="col-span-1">
                    <span
                      className={`inline-flex items-center justify-center h-8 w-8 rounded-full text-sm font-medium ${getRankStyle(i + 1)}`}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <div className="col-span-5 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                      <span className="font-display font-bold">
                        {player.username.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium">{player.username}</span>
                  </div>
                  <div className="col-span-2 text-center font-display text-lg font-bold">
                    {player.rating}
                  </div>
                  <div className="col-span-2 text-center text-muted-foreground hidden sm:block">
                    {player.gamesPlayed}
                  </div>
                  <div className="col-span-2 text-center text-sm text-muted-foreground">
                    {player.wins}/{player.losses}/{player.draws}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
