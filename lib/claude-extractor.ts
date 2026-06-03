// Claude AI for extracting structured contact data from scraped text

export interface ExtractedAgencyData {
  companyDescription: string;
  founders: Array<{
    name: string;
    role: string;
    email: string;
    phone: string;
    linkedin: string;
    confidence: number;
  }>;
  hrContacts: Array<{
    name: string;
    title: string;
    email: string;
    phone: string;
    linkedin: string;
    confidence: number;
  }>;
  decisionMakers: Array<{
    name: string;
    title: string;
    roleType: string;
    email: string;
    phone: string;
    linkedin: string;
    confidence: number;
  }>;
  services: string[];
  employeeCount: string;
  agencyType: string;
  opportunities: Array<{
    type: string;
    severity: 'high' | 'medium' | 'low';
    description: string;
  }>;
}

const DECISION_MAKER_TITLES = [
  'Founder', 'Co-Founder', 'CEO', 'Chief Executive Officer', 'Owner',
  'Managing Director', 'President', 'Head of Marketing', 'Marketing Director',
  'VP Marketing', 'Business Development', 'BDM', 'Sales Director',
  'Operations Manager', 'COO', 'Partnership Manager',
];

const HR_TITLES = [
  'HR Manager', 'Head of People', 'Talent Manager', 'People Manager',
  'Recruitment Manager', 'HR Director', 'People & Culture', 'Operations Manager',
  'Talent Acquisition',
];

export async function extractWithClaude(
  websiteText: string,
  companyName: string,
  websiteUrl: string,
  apiKey: string
): Promise<ExtractedAgencyData | null> {
  if (!apiKey || !websiteText.trim()) return null;

  // Truncate text to avoid token limits
  const truncated = websiteText.slice(0, 6000);

  const prompt = `You are a B2B lead extraction expert. Extract structured contact data from this dental marketing agency website.

Company: ${companyName}
Website: ${websiteUrl}

Website text:
"""
${truncated}
"""

Extract ONLY real people with REAL business emails (not info@, hello@, support@, contact@, admin@, sales@).
Focus on: Founders, CEOs, Owners, Co-Founders, HR Managers, Head of People, Marketing Heads, Business Development.

Return ONLY valid JSON with this exact structure (no markdown, no explanation):
{
  "companyDescription": "1-2 sentence description of what this agency does",
  "founders": [
    {
      "name": "Full Name",
      "role": "Founder|CEO|Owner|Co-Founder|Managing Director",
      "email": "real@theirdomain.com or empty string",
      "phone": "+1234567890 or empty string",
      "linkedin": "linkedin.com/in/slug or empty string",
      "confidence": 85
    }
  ],
  "hrContacts": [
    {
      "name": "Full Name",
      "title": "HR Manager|Head of People|etc",
      "email": "real@theirdomain.com or empty string",
      "phone": "or empty",
      "linkedin": "or empty",
      "confidence": 75
    }
  ],
  "decisionMakers": [
    {
      "name": "Full Name",
      "title": "Exact job title",
      "roleType": "Marketing|Operations|BDM|Sales|HR",
      "email": "real@theirdomain.com or empty",
      "phone": "or empty",
      "linkedin": "or empty",
      "confidence": 80
    }
  ],
  "services": ["Local SEO", "Google Ads", "Web Design"],
  "employeeCount": "1-10|11-50|51-200|201-500",
  "agencyType": "Full Service|SEO Specialist|PPC Agency|Social Media|Web Design",
  "opportunities": [
    {
      "type": "Missing City Pages",
      "severity": "high",
      "description": "No nearby city landing pages detected"
    }
  ]
}

Rules:
- Only include people you actually found in the text
- Never invent names or emails
- If email not found, use empty string ""
- Confidence = how sure you are this person works there (0-100)
- For opportunities: look for weak SEO signals, missing pages, no case studies, etc.`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!res.ok) throw new Error(`Claude API: ${res.status}`);
    const data = await res.json();
    const text = data.content?.[0]?.text || '';

    // Parse JSON from response
    const clean = text.replace(/```json|```/g, '').trim();
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;

    return JSON.parse(jsonMatch[0]) as ExtractedAgencyData;
  } catch (err) {
    console.error('Claude extraction error:', err);
    return null;
  }
}

// Use Claude to generate personalized outreach copy
export async function generateOutreachCopy(
  agency: {
    companyName: string;
    websiteUrl: string;
    city: string;
    state: string;
    opportunities: Array<{ type: string; description: string }>;
  },
  contact: { name: string; role: string },
  type: 'cold-email' | 'linkedin' | 'whatsapp',
  apiKey: string
): Promise<{ subject?: string; body: string }> {
  const oppText = agency.opportunities.slice(0, 3).map(o => `- ${o.type}: ${o.description}`).join('\n');
  const firstName = contact.name.split(' ')[0];

  const prompts: Record<string, string> = {
    'cold-email': `Write a personalized cold email to ${contact.name} (${contact.role}) at ${agency.companyName} (${agency.websiteUrl}).

Location: ${agency.city}, ${agency.state}
Detected opportunities for their dental clients:
${oppText}

Requirements:
- Personalized subject line referencing their specific agency or city
- Mention 1-2 specific issues found on their site/for their clients
- Clear value proposition (help dental agencies get more clients)
- Simple CTA: 15-minute call this week
- Professional but conversational tone
- End with: "P.S. Reply STOP to unsubscribe."

Return JSON only: {"subject": "...", "body": "..."}`,

    'linkedin': `Write a LinkedIn connection request message to ${firstName} at ${agency.companyName}.
Context: ${oppText.split('\n')[0]}
Max 280 characters. Friendly, specific, no spam.
Return JSON: {"body": "..."}`,

    'whatsapp': `Write a WhatsApp first message to ${firstName} at ${agency.companyName}.
Context: ${oppText.split('\n')[0]}
Max 160 characters. Casual, clear ask. Include emoji.
Return JSON: {"body": "..."}`,
  };

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 800,
        messages: [{ role: 'user', content: prompts[type] }],
      }),
    });

    const data = await res.json();
    const text = data.content?.[0]?.text || '';
    const clean = text.replace(/```json|```/g, '').trim();
    const jsonMatch = clean.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
  } catch {}

  return { subject: `Quick question about ${agency.companyName}`, body: `Hi ${firstName},\n\nI came across ${agency.companyName} and noticed some opportunities to help your dental clients get more visibility online.\n\nWould you be open to a quick 15-minute call this week?\n\nBest,\n[Your Name]\n\nP.S. Reply STOP to unsubscribe.` };
}

// Use Claude to verify if a found person matches the company
export async function verifyPersonMatch(
  personName: string,
  companyName: string,
  websiteUrl: string,
  sourceText: string,
  apiKey: string
): Promise<{ isMatch: boolean; confidence: number; role: string }> {
  if (!apiKey) return { isMatch: true, confidence: 60, role: 'Unknown' };

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 200,
        messages: [{
          role: 'user',
          content: `Does "${personName}" work at "${companyName}" (${websiteUrl})? 
Source text snippet: "${sourceText.slice(0, 500)}"
Return JSON only: {"isMatch": true/false, "confidence": 0-100, "role": "their role or Unknown"}`
        }],
      }),
    });

    const data = await res.json();
    const text = data.content?.[0]?.text || '';
    const clean = text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch {
    return { isMatch: true, confidence: 65, role: 'Unknown' };
  }
}
