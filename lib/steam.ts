import { getSteamApiUrl } from '@/utils/urls';

const STEAM_API_KEY = process.env.STEAM_API_KEY!;

export class SteamPrivateProfileError extends Error {
  constructor() {
    super('Steam profile is private');
    this.name = 'SteamPrivateProfileError';
  }
}

export async function getOwnedGames(steamId: string) {
  const url = getSteamApiUrl('IPlayerService/GetOwnedGames/v0001/', {
    key: STEAM_API_KEY,
    steamid: steamId,
    include_appinfo: '1',
    include_played_free_games: '1',
    format: 'json',
  });
  
  const response = await fetch(url, { next: { revalidate: 300 } });
  
  if (!response.ok) {
    throw new Error(`Steam API error: ${response.status}`);
  }
  
  const data = await response.json();
  
  if (data.response.game_count === 0) {
    throw new SteamPrivateProfileError();
  }
  
  return data;
}

export async function getPlayerSummaries(steamIds: string[]) {
  const url = getSteamApiUrl('ISteamUser/GetPlayerSummaries/v0002/', {
    key: STEAM_API_KEY,
    steamids: steamIds.join(','),
  });
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Steam API error: ${response.status}`);
  }
  
  return response.json();
}

export interface SteamOwnedGamesResponse {
  response: {
    game_count: number;
    games: SteamGameResponse[];
  };
}

export interface SteamGameResponse {
  appid: number;
  name: string;
  playtime_forever: number;
  img_icon_url: string;
  img_logo_url: string;
  rtime_last_played: number;
}

export interface PlayerSummariesResponse {
  response: {
    players: PlayerResponse[];
  };
}

export interface PlayerResponse {
  steamid: string;
  personaname: string;
  avatarfull: string;
  avatarmedium: string;
  profileurl: string;
  personastate: number;
}
