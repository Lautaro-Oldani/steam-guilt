export interface SteamUser {
  steamid: string;
  personaname: string;
  profileurl: string;
  avatarfull: string;
  avatarmedium: string;
  personastate: number;
  timecreated?: number;
}

export interface User {
  id: string;
  steamId: string;
  username: string;
  avatarUrl: string;
  profileUrl: string;
}

export interface Session {
  user: User;
  accessToken: string;
  libraryOrder: string[];
}
