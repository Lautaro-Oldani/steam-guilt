import { NextRequest, NextResponse } from 'next/server';
import { getLibrary, getLibraryPage } from '@/lib/library-service';
import { SteamPrivateProfileError } from '@/lib/steam';
import { PAGE_SIZE } from '@/utils/constants';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const steamId = searchParams.get('steamId');
  const offset = parseInt(searchParams.get('offset') || '0', 10);
  const limit = parseInt(searchParams.get('limit') || String(PAGE_SIZE), 10);
  const seed = searchParams.get('seed');

  if (!steamId) {
    return NextResponse.json(
      { error: 'steamId is required' },
      { status: 400 }
    );
  }

  try {
    const library = await getLibrary(steamId, seed ? parseInt(seed, 10) : undefined);
    const page = getLibraryPage(library, offset, limit);

    return NextResponse.json({
      games: page.games,
      nextOffset: page.nextOffset,
      hasMore: page.hasMore,
      totalCount: library.orderedGames.length,
    });
  } catch (error) {
    console.error('Error fetching library:', error);
    
    if (error instanceof SteamPrivateProfileError) {
      return NextResponse.json(
        { error: 'private_profile', message: 'This Steam profile is private. Make it public to view their library.' },
        { status: 403 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch library' },
      { status: 500 }
    );
  }
}
