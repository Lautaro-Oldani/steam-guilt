export const STEAM_CDN_BASE = 'https://steamcdn-a.akamaihd.net';
export const STEAM_API_BASE = 'http://api.steampowered.com';

export const getGameImageUrl = (appId: string, imgIconUrl: string): string => {
  if (!imgIconUrl) return '';
  return `${STEAM_CDN_BASE}/steamcommunity/public/images/apps/${appId}/${imgIconUrl}.jpg`;
};

export const getGameLogoUrl = (appId: string, imgLogoUrl: string): string => {
  if (!imgLogoUrl) return '';
  return `${STEAM_CDN_BASE}/steamcommunity/public/images/apps/${appId}/${imgLogoUrl}.jpg`;
};

export const getLibraryImageUrl = (appId: string): string => {
  return `https://steamcdn-a.akamaihd.net/steam/apps/${appId}/header.jpg`;
};

export const getSteamApiUrl = (endpoint: string, params: Record<string, string>): string => {
  const searchParams = new URLSearchParams(params);
  return `${STEAM_API_BASE}/${endpoint}?${searchParams.toString()}`;
};