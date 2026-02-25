import { Game } from './game';

export interface PaginatedResponse<T> {
  games: T[];
  nextOffset: number | null;
  hasMore: boolean;
  totalCount: number;
}

export type LibraryResponse = PaginatedResponse<Game>;

export interface PitchResponse {
  gameId: string;
  pitch: string;
  generatedAt: string;
}

export interface LikeRequest {
  gameId: string;
  action: 'like' | 'dislike' | 'confirm_discard';
}

export interface LikeResponse {
  success: boolean;
}

export type ApiError = {
  error: string;
  message: string;
};
