"use client";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/app/lib/auth";
import { Arena, getArenas, createArena, joinArena } from "@/app/lib/arenas";
import { Plus, Users, Clock, Search, Swords, Play } from "lucide-react";
import { toast } from "@/app/hooks/use-toast";

export default function Arenas() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [arenas, setArenas] = useState<Arena[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newArenaName, setNewArenaName] = useState("");
  const [newArenaTimeControl, setNewArenaTimeControl] = useState("10+0");

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    setArenas(getArenas());
  }, []);

  const filteredArenas = arenas.filter((arena) => {
    const matchesSearch =
      arena.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      arena.creatorUsername.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || arena.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateArena = () => {
    if (!user || !newArenaName.trim()) return;

    const arena = createArena(
      newArenaName.trim(),
      user.id,
      user.username,
      newArenaTimeControl,
    );
    setArenas(getArenas());
    setIsCreateOpen(false);
    setNewArenaName("");
    toast({
      title: "Arena created!",
      description: `"${arena.name}" is ready for challengers.`,
    });
  };

  const handleJoinArena = (arenaId: string) => {
    if (!user) return;

    const success = joinArena(arenaId, user.id);
    if (success) {
      setArenas(getArenas());
      toast({ title: "Joined arena!", description: "Get ready to play." });
    } else {
      toast({
        title: "Cannot join",
        description: "Arena is full or you are already in it.",
        variant: "destructive",
      });
    }
  };

  const getStatusBadge = (status: Arena["status"]) => {
    const styles = {
      waiting: "bg-secondary text-secondary-foreground",
      in_progress: "bg-primary text-primary-foreground",
      finished: "bg-muted text-muted-foreground",
    };
    const labels = {
      waiting: "Waiting",
      in_progress: "In Progress",
      finished: "Finished",
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}
      >
        {labels[status]}
      </span>
    );
  };

  const formatTimeAgo = (dateString: string) => {
    const seconds = Math.floor(
      (Date.now() - new Date(dateString).getTime()) / 1000,
    );
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12 flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Arena Lobby</h1>
            <p className="text-muted-foreground mt-1">
              Find a game or create your own arena
            </p>
          </div>

          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Arena
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  Create New Arena
                </DialogTitle>
                <DialogDescription>
                  Set up a new game for others to join
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="arena-name">Arena Name</Label>
                  <Input
                    id="arena-name"
                    placeholder="Grandmaster Challenge"
                    value={newArenaName}
                    onChange={(e) => setNewArenaName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time-control">Time Control</Label>
                  <Select
                    value={newArenaTimeControl}
                    onValueChange={setNewArenaTimeControl}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1+0">Bullet 1+0</SelectItem>
                      <SelectItem value="3+0">Blitz 3+0</SelectItem>
                      <SelectItem value="3+2">Blitz 3+2</SelectItem>
                      <SelectItem value="5+0">Blitz 5+0</SelectItem>
                      <SelectItem value="5+3">Blitz 5+3</SelectItem>
                      <SelectItem value="10+0">Rapid 10+0</SelectItem>
                      <SelectItem value="15+10">Rapid 15+10</SelectItem>
                      <SelectItem value="30+0">Classical 30+0</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleCreateArena}
                  className="w-full"
                  disabled={!newArenaName.trim()}
                >
                  Create Arena
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search arenas..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="waiting">Waiting</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="finished">Finished</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Arena List */}
        {filteredArenas.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-12 text-center">
              <Swords className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-display text-lg font-semibold mb-2">
                No arenas found
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || statusFilter !== "all"
                  ? "Try adjusting your search or filters"
                  : "Be the first to create an arena!"}
              </p>
              <Button onClick={() => setIsCreateOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Arena
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredArenas.map((arena) => (
              <Card
                key={arena.id}
                className="hover:border-foreground/20 transition-colors"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-lg font-semibold">
                          {arena.name}
                        </h3>
                        {getStatusBadge(arena.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {arena.players.length}/{arena.maxPlayers} players
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {arena.timeControl}
                        </span>
                        <span>by {arena.creatorUsername}</span>
                        <span>{formatTimeAgo(arena.createdAt)}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {arena.status === "waiting" &&
                        !arena.players.includes(user?.id || "") && (
                          <Button onClick={() => handleJoinArena(arena.id)}>
                            <Play className="h-4 w-4 mr-2" />
                            Join
                          </Button>
                        )}
                      {arena.players.includes(user?.id || "") &&
                        arena.status !== "finished" && (
                          <Button variant="secondary">
                            <Swords className="h-4 w-4 mr-2" />
                            {arena.status === "waiting"
                              ? "Waiting..."
                              : "Playing"}
                          </Button>
                        )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
