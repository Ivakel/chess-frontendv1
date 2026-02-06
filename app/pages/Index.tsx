import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { ChessBoard } from "@/components/ChessBoard";
import { useAuth } from "@/app/lib/auth";
import { getArenas } from "@/app/lib/arenas";
import { getLeaderboard } from "@/app/lib/stats";
import { Crown, Users, Trophy, Swords, ArrowRight } from "lucide-react";

const Index = () => {
  const { user } = useAuth();
  const arenas = getArenas();
  const leaderboard = getLeaderboard().slice(0, 3);

  const activeArenas = arenas.filter((a) => a.status === "waiting").length;
  const inProgressGames = arenas.filter(
    (a) => a.status === "in_progress",
  ).length;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 chess-pattern opacity-5" />
        <div className="container relative py-24 md:py-32 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50">
                <Crown className="h-4 w-4" />
                <span className="text-sm font-medium">The Art of Strategy</span>
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Master Your
                <span className="block text-gradient">Chess Game</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-md">
                Join the arena. Challenge players from around the world. Rise
                through the ranks and become a grandmaster.
              </p>

              <div className="flex flex-wrap gap-4">
                {user ? (
                  <Button size="lg" asChild className="group">
                    <Link to="/arenas">
                      Enter Arena
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button size="lg" asChild className="group">
                      <Link to="/auth?mode=signup">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <Link to="/auth">Sign In</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end animate-slide-up">
              <div className="relative">
                <ChessBoard size="lg" className="rotate-3 shadow-2xl" />
                <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                      <Swords className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {activeArenas} Active Arenas
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {inProgressGames} games in progress
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-secondary/30">
        <div className="container py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Players", value: "2,847", icon: Users },
              { label: "Games Today", value: "1,234", icon: Swords },
              { label: "Total Games", value: "156K", icon: Trophy },
              { label: "Arenas", value: arenas.length.toString(), icon: Crown },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <stat.icon className="h-6 w-6 mx-auto text-muted-foreground" />
                <p className="font-display text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Players Preview */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Top Players
            </h2>
            <p className="text-muted-foreground">
              The best of the best. Will you join them?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {leaderboard.map((player, i) => (
              <div
                key={player.id}
                className="group relative p-6 rounded-lg border border-border bg-card hover:border-foreground/20 transition-all"
              >
                <div className="absolute top-4 right-4 font-display text-4xl font-bold text-muted-foreground/20">
                  #{i + 1}
                </div>
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                    <span className="font-display text-lg font-bold">
                      {player.username.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium">{player.username}</h3>
                    <p className="text-sm text-muted-foreground">
                      Rating: {player.rating}
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>{player.wins}W</span>
                    <span>{player.losses}L</span>
                    <span>{player.draws}D</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" asChild>
              <Link to="/leaderboard">
                View Full Leaderboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
