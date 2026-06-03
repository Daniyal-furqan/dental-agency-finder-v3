import { NextRequest, NextResponse } from 'next/server';
import { generateOutreachCopy } from '@/lib/claude-extractor';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { agency, contact, type } = body;
  const apiKey = process.env.ANTHROPIC_API_KEY || '';
  if (!apiKey) return NextResponse.json({ success: false, error: 'No API key configured' }, { status: 400 });

  const result = await generateOutreachCopy(agency, contact, type, apiKey);
  return NextResponse.json({ success: true, ...result });
}
