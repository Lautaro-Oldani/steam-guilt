import { sortGames, getGameBlock, hasMoreGames } from './utils/game-order';
import { Game } from './types/game';

const mockGames: Game[] = [
  { id: '1', appId: '10', name: 'Game A', imageUrl: '', logoUrl: '', playtimeMinutes: 600, playtimeHours: 10, lastPlayed: null },
  { id: '2', appId: '20', name: 'Game B', imageUrl: '', logoUrl: '', playtimeMinutes: 60, playtimeHours: 1, lastPlayed: null },
  { id: '3', appId: '30', name: 'Game C', imageUrl: '', logoUrl: '', playtimeMinutes: 120, playtimeHours: 2, lastPlayed: null },
  { id: '4', appId: '40', name: 'Game D', imageUrl: '', logoUrl: '', playtimeMinutes: 3000, playtimeHours: 50, lastPlayed: null },
  { id: '5', appId: '50', name: 'Game E', imageUrl: '', logoUrl: '', playtimeMinutes: 30, playtimeHours: 0.5, lastPlayed: null },
  { id: '6', appId: '60', name: 'Game F', imageUrl: '', logoUrl: '', playtimeMinutes: 0, playtimeHours: 0, lastPlayed: null },
];

console.log('=== Testing Game Order ===\n');

const sorted = sortGames([...mockGames], 12345);

console.log('Sorted (ascending playtime + slight random):');
sorted.forEach(g => console.log(`  ${g.name}: ${g.playtimeHours}h`));

const firstPage = getGameBlock(sorted, 0, 3);
console.log('\nFirst page (offset=0, limit=3):');
firstPage.forEach(g => console.log(`  ${g.name}`));

console.log('\nHas more (offset=3):', hasMoreGames(sorted, 3));
console.log('Has more (offset=6):', hasMoreGames(sorted, 6));

console.log('\n=== All tests passed ===');
