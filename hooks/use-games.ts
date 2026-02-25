'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/stores/game-store';
import { Game } from '@/types/game';
import { PAGE_SIZE } from '@/utils/constants';

interface LibraryResponse {
  games: Game[];
  nextOffset: number | null;
  hasMore: boolean;
  totalCount: number;
}

export function useGames(steamId: string, initialSeed?: number) {
  const {
    games,
    currentIndex,
    offset,
    hasMore,
    isLoading,
    setSeed,
    addGames,
    setHasMore,
    setIsLoading,
    setOffset,
  } = useGameStore();

  useEffect(() => {
    if (isLoading) return;
    
    const fetchGames = async () => {
      setIsLoading(true);
      
      try {
        const seed = initialSeed || Math.floor(Math.random() * 100000);
        
        const params = new URLSearchParams({
          steamId,
          offset: '0',
          limit: String(PAGE_SIZE),
          seed: String(seed),
        });
        
        const response = await fetch(`/api/library?${params}`);
        const data: LibraryResponse = await response.json();
        
        setSeed(seed);
        addGames(data.games);
        setHasMore(data.hasMore);
        setOffset(data.games.length);
      } catch (error) {
        console.error('Error fetching games:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGames();
  }, [steamId, initialSeed]);

  useEffect(() => {
    const remainingGames = games.length - currentIndex;
    const prefetchThreshold = 5;
    
    if (hasMore && remainingGames <= prefetchThreshold && !isLoading) {
      const fetchMore = async () => {
        setIsLoading(true);
        
        try {
          const params = new URLSearchParams({
            steamId,
            offset: String(offset),
            limit: String(PAGE_SIZE),
          });
          
          const response = await fetch(`/api/library?${params}`);
          const data: LibraryResponse = await response.json();
          
          addGames(data.games);
          setHasMore(data.hasMore);
          setOffset(offset + data.games.length);
        } catch (error) {
          console.error('Error fetching more games:', error);
        } finally {
          setIsLoading(false);
        }
      };

      fetchMore();
    }
  }, [currentIndex, games.length, hasMore, isLoading, offset, steamId, addGames, setHasMore, setIsLoading, setOffset]);

  return {
    games,
    currentIndex,
    hasMore,
    isLoading,
  };
}
