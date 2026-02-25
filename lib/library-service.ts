import { Game } from '@/types/game';
import { getOwnedGames, type SteamGameResponse } from './steam';
import { sortGames } from '@/utils/game-order';
import { getGameImageUrl, getLibraryImageUrl } from '@/utils/urls';

const EXCLUDED_APP_IDS = new Set([
  228990, 229890, 244630, 246820, 290300, 351510, 476420,
]);

const EXCLUDED_KEYWORDS = [
  'soundtrack',
  'original soundtrack',
  'demo',
  'beta',
  'alpha',
  'trial',
  'demo version',
];

export interface LibraryCache {
  games: Game[];
  orderedGames: Game[];
  seed: number;
  timestamp: number;
}

const libraryCache = new Map<string, LibraryCache>();

const CACHE_TTL = 5 * 60 * 1000;

function filterGames(games: SteamGameResponse[]): Game[] {
  return games
    .filter((game) => {
      if (EXCLUDED_APP_IDS.has(game.appid)) return false;
      
      const nameLower = game.name.toLowerCase();
      if (EXCLUDED_KEYWORDS.some((kw) => nameLower.includes(kw))) return false;
      
      return true;
    })
    .map((game) => {
      const appId = String(game.appid);
      return {
        id: appId,
        appId,
        name: game.name,
        imageUrl: getLibraryImageUrl(appId),
        logoUrl: getGameImageUrl(appId, game.img_logo_url),
        playtimeMinutes: game.playtime_forever,
        playtimeHours: Math.round(game.playtime_forever / 60 * 10) / 10,
        lastPlayed: game.rtime_last_played > 0 
          ? new Date(game.rtime_last_played * 1000) 
          : null,
      };
    });
}

export async function getLibrary(steamId: string, seed?: number): Promise<LibraryCache> {
  const librarySeed = seed || Math.floor(Math.random() * 100000);
  const cacheKey = `${steamId}_${librarySeed}`;
  
  const cached = libraryCache.get(cacheKey);
  
  if (cached) {
    return cached;
  }

  const response = await getOwnedGames(steamId);
  const games = filterGames(response.response.games);
  
  const orderedGames = sortGames(games, librarySeed);
  
  const libraryData: LibraryCache = {
    games,
    orderedGames,
    seed: librarySeed,
    timestamp: Date.now(),
  };
  
  libraryCache.set(cacheKey, libraryData);
  
  return libraryData;
}

export function getLibraryPage(
  library: LibraryCache,
  offset: number,
  limit: number
): { games: Game[]; hasMore: boolean; nextOffset: number | null } {
  const games = library.orderedGames.slice(offset, offset + limit);
  const hasMore = offset + limit < library.orderedGames.length;
  const nextOffset = hasMore ? offset + limit : null;
  
  return { games, hasMore, nextOffset };
}

export function clearLibraryCache(steamId?: string): void {
  if (steamId) {
    libraryCache.delete(steamId);
  } else {
    libraryCache.clear();
  }
}
