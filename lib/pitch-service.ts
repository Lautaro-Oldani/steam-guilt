import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const PITCH_CACHE_TTL = 60 * 60 * 1000;
const pitchCache = new Map<string, { pitch: string; timestamp: number }>();

export async function generatePitch(gameName: string, appId: string): Promise<string> {
  const cacheKey = appId;
  const cached = pitchCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < PITCH_CACHE_TTL) {
    return cached.pitch;
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: `Give me a very short 1-line pitch (max 15 words) for the video game "${gameName}". Make it sound exciting and fun.`,
        },
      ],
      max_tokens: 50,
    });

    let pitch = completion.choices[0]?.message?.content?.trim() || '';
    
    if (pitch.length > 100) {
      pitch = pitch.substring(0, 100) + '...';
    }
    
    pitchCache.set(cacheKey, { pitch, timestamp: Date.now() });
    
    return pitch;
  } catch (error) {
    console.error('Error generating pitch:', error);
    return `Time to play ${gameName}!`;
  }
}
