export const PAGE_SIZE = 15;

export const API_ROUTES = {
  LIBRARY: '/api/library',
  PITCH: (gameId: string) => `/api/games/${gameId}/pitch`,
  LIKES: '/api/likes',
} as const;
