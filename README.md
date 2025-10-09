# BusyForm

Voice-first, frictionless data collection for busy humans. Answer first, structure later.

## Features

- Voice-first forms with real-time ASR
- Shorthand expansion ("tmrw 3p" → "Tomorrow at 3:00 PM")
- AI field mapping with explainability
- Adaptive pacing based on confidence
- Cross-channel continuity (web, SMS, email)
- Privacy-first with local PII redaction

## Tech Stack

- Next.js 15 with TypeScript
- Prisma + PostgreSQL
- OpenAI GPT-4 & Whisper
- Tailwind CSS + Framer Motion

## Setup

```bash
npm install
cp .env.example .env
# Add your credentials to .env
npx prisma generate
npx prisma db push
npm run dev
```

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection
- `OPENAI_API_KEY` - OpenAI API key
- `NEXTAUTH_SECRET` - Auth secret
- `NEXTAUTH_URL` - App URL

## Project Structure

```
src/
├── app/              # Next.js pages
├── components/       # React components
│   ├── ui/          # Base components
│   ├── voice-recorder.tsx
│   └── question-display.tsx
└── lib/             # Core libraries
    ├── asr-service.ts
    ├── shorthand-expander.ts
    ├── field-mapper.ts
    └── types.ts
```

## License

MIT
