'use server';

import { redirect } from 'next/navigation';

function extractSteamId(input: string): string | null {
  const patterns = [
    /steamcommunity\.com\/id\/([a-zA-Z0-9_-]+)/,
    /steamcommunity\.com\/profiles\/(\d+)/,
    /^(\d{17})$/,
    /^([a-zA-Z0-9_-]+)$/,
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export async function startSwiping(formData: FormData) {
  const input = formData.get('steamId') as string;
  const steamId = extractSteamId(input);
  
  if (steamId) {
    redirect(`/swipe?steamId=${encodeURIComponent(steamId)}`);
  }
}
