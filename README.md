# 🦷 Dental Agency Finder Pro

AI-powered SaaS tool to find dental marketing agencies with verified decision-maker contacts.

## Features

- 🔍 Search by Country, State, City, Zip Code, or Radius
- 📊 500+ agencies per search with accurate data
- ✉️ Verified founder, HR, and decision-maker emails
- 🔗 LinkedIn profiles auto-discovered
- 💬 WhatsApp numbers (public sources only)
- 🛡️ Email verification (format, MX, SMTP, catch-all, disposable, role-based)
- ⚠️ Spam risk checker (SPF, DKIM, DMARC, blacklist)
- 🤖 AI-generated cold email, LinkedIn & WhatsApp outreach
- 📤 CSV export with all columns
- 🚫 Blocks generic emails (info@, hello@, support@, etc.)

## Quick Deploy to Vercel

1. Push this repo to GitHub
2. Go to vercel.com → Import Project → Select repo
3. Add environment variables (optional for AI outreach):
   - `ANTHROPIC_API_KEY`
4. Deploy → Done!

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your API keys to .env.local
npm run dev
```

Open http://localhost:3000

## Pages

| Page | Description |
|------|-------------|
| Dashboard | Overview stats and recent agencies |
| Agency Search | Full filter panel with cascading country/state/city |
| Companies | All 500+ agencies with pagination |
| Founders | All founders/CEOs/owners with verified emails |
| HR Contacts | HR managers and people team contacts |
| Decision Makers | All decision makers with roles |
| Verified Emails | Email verification status for all contacts |
| WhatsApp Numbers | Publicly available WhatsApp numbers only |
| LinkedIn Profiles | Company pages and person profiles |
| Spam Risk | SPF/DKIM/DMARC/blacklist checker |
| Outreach Ready | Pre-filtered, safe-to-contact leads |
| Export | CSV export with all 24 columns |
| Settings | API keys, safety toggles, blocked prefixes |

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **State**: Zustand
- **AI Outreach**: Claude API (claude-sonnet-4)
- **Font**: Poppins
- **Export**: CSV (native), Excel ready
