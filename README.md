# BusyForm

> **Voice-first, frictionless data collection for busy humans**

BusyForm is a revolutionary form platform that flips the traditional paradigm: *answer first, structure later*. Capture quick signals through voice notes, shorthand, and taps, then let AI turn them into clean, structured responses.

## 🚀 Key Features

### Core Differentiators

1. **Voice-First Forms**: Large mic affordance on every question with real-time ASR, punctuation restoration, and disfluency removal
2. **Shorthand → Fullhand**: Domain-aware expansion ("tmrw 3p conf rm A" → "Tomorrow at 3:00 PM in Conference Room A")
3. **Adaptive Pacing**: Switches to rapid mode based on ASR confidence and user behavior
4. **Continuity Links**: Resume across channels (web ↔ SMS ↔ email ↔ WhatsApp)
5. **Answer-Now/Structure-Later**: AI maps responses to fields with explainable transformations
6. **Auto-Followups**: Smart email/SMS for missing fields with one-tap replies
7. **Privacy-First**: Local PII redaction, per-question retention policies

### Additional Features

- ✨ Micro-commit UX with sub-1s transitions
- 🎯 60fps animations with spring-based motion
- 📊 Real-time analytics dashboard
- 🔗 Webhooks & integrations (Zapier, Slack, Notion, etc.)
- 🌐 Multi-channel support (Web, SMS, Email, WhatsApp)
- 🔒 Enterprise-grade security (SOC2, HIPAA-ready)
- 📱 PWA with offline capabilities

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL with Row-Level Security
- **AI/ML**: OpenAI GPT-4 & Whisper
- **Storage**: AWS S3 / Azure Blob
- **Real-time**: WebSockets / Server-Sent Events
- **Queue**: Redis / BullMQ
- **Auth**: NextAuth.js with Passkey support

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- OpenAI API key
- AWS account (for media storage)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/busyform.git
   cd busyform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your credentials.

4. **Initialize database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
busyform/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── voice-recorder.tsx
│   │   └── question-display.tsx
│   └── lib/             # Core libraries
│       ├── types.ts     # TypeScript types
│       ├── prisma.ts    # Database client
│       ├── asr-service.ts
│       ├── shorthand-expander.ts
│       └── field-mapper.ts
├── prisma/
│   └── schema.prisma    # Database schema
├── public/              # Static assets
└── package.json
```

## 🎯 Quick Start Guide

### Creating Your First Form

1. Sign up at `/signup`
2. Navigate to Dashboard
3. Click "Create New Form"
4. Add questions with voice/text input options
5. Configure adaptive pacing and branching rules
6. Publish and share magic link

### Responding to a Form

1. Click magic link
2. Grant microphone permission
3. Speak your answers or type
4. Use quick chips for fast responses
5. Review & fix AI-mapped fields
6. Submit

## 🔧 Configuration

### Shorthand Domains

Configure domain-specific shorthand rules in `src/lib/shorthand-expander.ts`:

- `default`: Common abbreviations and dates
- `meeting`: Meeting-specific expansions
- `medical`: Healthcare terminology
- `custom`: Your own rules

### Privacy Settings

Configure in form settings:

- **Standard**: Basic encryption
- **Enhanced**: Local PII redaction
- **HIPAA**: Full compliance mode

## 🧪 Testing

```bash
npm run test          # Run tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

## 📚 API Documentation

### Endpoints

- `POST /api/ingest/audio` - Upload and transcribe audio
- `POST /api/nlp/expand` - Expand shorthand
- `POST /api/map` - Map to form fields
- `POST /api/followups` - Schedule followups
- `GET /api/sessions/:id` - Get session progress

See full API docs at `/docs/api`.

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t busyform .
docker run -p 3000:3000 busyform
```

### Environment Variables

Required for production:
- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `OPENAI_API_KEY`
- `AWS_ACCESS_KEY_ID` & `AWS_SECRET_ACCESS_KEY`

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for Whisper and GPT-4
- Vercel for Next.js and hosting
- shadcn for the beautiful UI components
- The open-source community

## 📞 Support

- 📧 Email: support@busyform.com
- 💬 Discord: [Join our community](https://discord.gg/busyform)
- 📖 Documentation: [docs.busyform.com](https://docs.busyform.com)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/busyform/issues)

## 🗺️ Roadmap

- [x] Core voice recording & transcription
- [x] Shorthand expansion engine
- [x] AI field mapping
- [ ] SMS/WhatsApp integration
- [ ] Calendar integration
- [ ] On-device ASR for privacy
- [ ] Multi-language support
- [ ] HIPAA compliance certification

## 💡 Patent Notice

The following features are patent-pending:
1. Adaptive per-respondent pacing engine
2. Answer-Now/Structure-Later pipeline
3. Cross-channel continuity system

---

**Built with ❤️ for busy humans**

[Website](https://busyform.com) • [Demo](https://demo.busyform.com) • [Blog](https://blog.busyform.com)
