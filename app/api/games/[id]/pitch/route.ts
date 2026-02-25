import { NextRequest, NextResponse } from 'next/server';
import { generatePitch } from '@/lib/pitch-service';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  const searchParams = request.nextUrl.searchParams;
  const gameName = searchParams.get('gameName');
  
  if (!gameName) {
    return NextResponse.json(
      { error: 'gameName is required' },
      { status: 400 }
    );
  }

  try {
    const pitch = await generatePitch(gameName, id);
    
    return NextResponse.json({
      gameId: id,
      pitch,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error generating pitch:', error);
    return NextResponse.json(
      { error: 'Failed to generate pitch' },
      { status: 500 }
    );
  }
}
