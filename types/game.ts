export interface SteamGame {
  appId: string;
  name: string;
  imgIconUrl: string;
  imgLogoUrl: string;
  playtimeForever: number;
  playtimeWindowsForever: number;
  playtimeMacForever: number;
  playtimeLinuxForever: number;
  rtimeLastPlayed: number;
  hasCommunityVisibleStats: boolean;
  visibleInGame: boolean;
  hasLocalizedName: boolean;
}

export interface Game {
  id: string;
  appId: string;
  name: string;
  imageUrl: string;
  logoUrl: string;
  playtimeMinutes: number;
  playtimeHours: number;
  lastPlayed: Date | null;
  rating?: number;
}

export interface GameWithPitch extends Game {
  pitch?: string;
}
