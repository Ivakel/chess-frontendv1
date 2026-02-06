export interface Arena {
  id: string;
  name: string;
  creatorId: string;
  creatorUsername: string;
  players: string[];
  maxPlayers: number;
  status: 'waiting' | 'in_progress' | 'finished';
  createdAt: string;
  timeControl: string;
}

const ARENAS_KEY = 'chess_arena_arenas';

export const getArenas = (): Arena[] => {
  const arenas = localStorage.getItem(ARENAS_KEY);
  return arenas ? JSON.parse(arenas) : getDefaultArenas();
};

export const saveArenas = (arenas: Arena[]) => {
  localStorage.setItem(ARENAS_KEY, JSON.stringify(arenas));
};

export const createArena = (
  name: string,
  creatorId: string,
  creatorUsername: string,
  timeControl: string,
  maxPlayers: number = 2
): Arena => {
  const arenas = getArenas();
  const newArena: Arena = {
    id: crypto.randomUUID(),
    name,
    creatorId,
    creatorUsername,
    players: [creatorId],
    maxPlayers,
    status: 'waiting',
    createdAt: new Date().toISOString(),
    timeControl,
  };
  arenas.push(newArena);
  saveArenas(arenas);
  return newArena;
};

export const joinArena = (arenaId: string, userId: string): boolean => {
  const arenas = getArenas();
  const arena = arenas.find((a) => a.id === arenaId);

  if (!arena || arena.players.length >= arena.maxPlayers || arena.players.includes(userId)) {
    return false;
  }

  arena.players.push(userId);
  if (arena.players.length === arena.maxPlayers) {
    arena.status = 'in_progress';
  }
  saveArenas(arenas);
  return true;
};

export const leaveArena = (arenaId: string, userId: string): boolean => {
  const arenas = getArenas();
  const arena = arenas.find((a) => a.id === arenaId);

  if (!arena) return false;

  arena.players = arena.players.filter((p) => p !== userId);
  if (arena.players.length === 0) {
    const index = arenas.indexOf(arena);
    arenas.splice(index, 1);
  }
  saveArenas(arenas);
  return true;
};

const getDefaultArenas = (): Arena[] => [
  {
    id: '1',
    name: 'Grandmaster Challenge',
    creatorId: 'demo-1',
    creatorUsername: 'ChessMaster',
    players: ['demo-1'],
    maxPlayers: 2,
    status: 'waiting',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    timeControl: '10+0',
  },
  {
    id: '2',
    name: 'Blitz Battle',
    creatorId: 'demo-2',
    creatorUsername: 'SpeedKing',
    players: ['demo-2', 'demo-3'],
    maxPlayers: 2,
    status: 'in_progress',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    timeControl: '3+2',
  },
  {
    id: '3',
    name: 'Casual Games',
    creatorId: 'demo-4',
    creatorUsername: 'KnightRider',
    players: ['demo-4'],
    maxPlayers: 2,
    status: 'waiting',
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    timeControl: '15+10',
  },
];
