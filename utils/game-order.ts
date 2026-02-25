import { Game } from '@/types/game';

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function sortGames(games: Game[], seed: number): Game[] {
  const gamesWithRating = games.map((game, idx) => ({
    game,
    sortRating: seededRandom(idx * 1000 + seed) * 100,
  }));

  const sorted = gamesWithRating
    .sort((a, b) => {
      const playtimeDiff = a.game.playtimeHours - b.game.playtimeHours;
      if (playtimeDiff !== 0) return playtimeDiff;
      return b.sortRating - a.sortRating;
    })
    .map((g) => g.game);

  const result: Game[] = [];
  const blockSize = 5;
  
  for (let i = 0; i < sorted.length; i += blockSize) {
    const block = sorted.slice(i, Math.min(i + blockSize, sorted.length));
    const blockSeed = seed + Math.floor(i / blockSize);
    
    if (block.length > 1) {
      const first = block[0];
      const last = block[block.length - 1];
      const swapChance = seededRandom(blockSeed);
      if (swapChance > 0.5) {
        block[0] = last;
        block[block.length - 1] = first;
      }
    }
    
    result.push(...block);
  }
  
  return result;
}

export function getGameBlock(games: Game[], offset: number, limit: number): Game[] {
  return games.slice(offset, offset + limit);
}

export function hasMoreGames(games: Game[], offset: number): boolean {
  return offset < games.length;
}
