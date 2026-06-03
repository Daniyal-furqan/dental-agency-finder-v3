import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    serpapi: !!process.env.SERPAPI_KEY,
    googlePlaces: !!process.env.GOOGLE_PLACES_KEY,
    anthropic: !!process.env.ANTHROPIC_API_KEY,
    allReady: !!(process.env.SERPAPI_KEY && process.env.GOOGLE_PLACES_KEY && process.env.ANTHROPIC_API_KEY),
  });
}
