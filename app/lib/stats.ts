export interface PlayerStats {
  id: string;
  username: string;
  wins: number;
  losses: number;
  draws: number;
  gamesPlayed: number;
  rating: number;
}

export interface GameHistory {
  id: string;
  date: string;
  opponent: string;
  result: 'win' | 'loss' | 'draw';
  timeControl: string;
  ratingChange: number;
}

const STATS_KEY = 'chess_arena_stats';

export const getLeaderboard = (): PlayerStats[] => {
  const stats = localStorage.getItem(STATS_KEY);
  const playerStats = stats ? JSON.parse(stats) : getDefaultLeaderboard();
  return playerStats.sort((a: PlayerStats, b: PlayerStats) => b.rating - a.rating);
};

export const getPlayerStats = (userId: string): PlayerStats | null => {
  const stats = getLeaderboard();
  return stats.find((s) => s.id === userId) || null;
};

export const getPlayerGameHistory = (userId: string): GameHistory[] => {
  // Mock game history for demo
  const mockHistory: GameHistory[] = [
    {
      id: '1',
      date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      opponent: 'ChessMaster',
      result: 'win',
      timeControl: '10+0',
      ratingChange: 12,
    },
    {
      id: '2',
      date: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      opponent: 'SpeedKing',
      result: 'loss',
      timeControl: '3+2',
      ratingChange: -8,
    },
    {
      id: '3',
      date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      opponent: 'KnightRider',
      result: 'draw',
      timeControl: '15+10',
      ratingChange: 0,
    },
    {
      id: '4',
      date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      opponent: 'QueenGambit',
      result: 'win',
      timeControl: '5+3',
      ratingChange: 15,
    },
  ];
  return mockHistory;
};

const getDefaultLeaderboard = (): PlayerStats[] => [
  { id: 'demo-1', username: 'ChessMaster', wins: 156, losses: 42, draws: 23, gamesPlayed: 221, rating: 2145 },
  { id: 'demo-2', username: 'SpeedKing', wins: 203, losses: 89, draws: 34, gamesPlayed: 326, rating: 2089 },
  { id: 'demo-3', username: 'QueenGambit', wins: 98, losses: 45, draws: 18, gamesPlayed: 161, rating: 1987 },
  { id: 'demo-4', username: 'KnightRider', wins: 134, losses: 67, draws: 29, gamesPlayed: 230, rating: 1923 },
  { id: 'demo-5', username: 'BishopSlayer', wins: 87, losses: 52, draws: 21, gamesPlayed: 160, rating: 1856 },
  { id: 'demo-6', username: 'RookMaster', wins: 76, losses: 48, draws: 16, gamesPlayed: 140, rating: 1798 },
  { id: 'demo-7', username: 'PawnStorm', wins: 65, losses: 55, draws: 20, gamesPlayed: 140, rating: 1734 },
  { id: 'demo-8', username: 'EndgameKing', wins: 112, losses: 78, draws: 30, gamesPlayed: 220, rating: 1689 },
];
