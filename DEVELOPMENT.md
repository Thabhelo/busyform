# BusyForm Development Guide

## 🎯 Current Implementation Status

### ✅ Completed (First Iteration)

1. **Project Foundation**
   - Next.js 15 with App Router
   - TypeScript configuration
   - Tailwind CSS with custom design tokens
   - Framer Motion for animations

2. **Database Layer**
   - Comprehensive Prisma schema with 15+ models
   - Support for organizations, forms, sessions, responses
   - Analytics, integrations, and audit logging
   - Prepared for Row-Level Security (RLS)

3. **Core AI/ML Features**
   - **ASR Service** (`src/lib/asr-service.ts`)
     - OpenAI Whisper integration
     - Streaming transcription support
     - Confidence scoring

   - **Shorthand Expander** (`src/lib/shorthand-expander.ts`)
     - Domain-specific expansion rules (default, meeting, medical)
     - Abbreviation handling (tmrw → tomorrow, 3p → 3:00 PM)
     - Date/time normalization
     - Custom rule support

   - **Field Mapper** (`src/lib/field-mapper.ts`)
     - GPT-4 powered entity extraction
     - Multi-field mapping from single response
     - Explainability logs for AI decisions
     - Validation rule enforcement

4. **UI Components**
   - **Voice Recorder** (`src/components/voice-recorder.tsx`)
     - WebAudio API integration
     - Real-time audio level visualization
     - Animated recording indicator
     - VAD (Voice Activity Detection) ready

   - **Question Display** (`src/components/question-display.tsx`)
     - Multiple input types (voice, text, choice, scale, yes/no)
     - Quick chips for rapid responses
     - Auto-transcription display
     - Animated transitions

   - **shadcn/ui Components**
     - Button, Card, Input (extendable)
     - Design system with CSS variables

5. **Landing Page**
   - Marketing content
   - Feature showcase
   - Navigation structure

## 🚧 Next Steps (Priority Order)

### Phase 1: Core Functionality (Week 1-2)

1. **Authentication System**
   ```bash
   npm install next-auth@beta
   ```
   - Create `/src/app/api/auth/[...nextauth]/route.ts`
   - Implement email/password + OAuth providers
   - Add passkey support (WebAuthn)
   - Session management

2. **Form Builder UI**
   - Dashboard page (`/src/app/dashboard/page.tsx`)
   - Form editor (`/src/app/forms/[id]/edit/page.tsx`)
   - Drag-and-drop question ordering
   - Live preview mode
   - Question type selector
   - Branching logic UI

3. **Respondent Flow**
   - Magic link generation (`/src/lib/magic-links.ts`)
   - Session resumption (`/src/app/s/[token]/page.tsx`)
   - Progress tracking
   - Auto-save functionality

4. **API Routes**
   ```
   /api/ingest/audio     - Audio upload & transcription
   /api/nlp/expand       - Shorthand expansion
   /api/map              - Field mapping
   /api/sessions/:id     - Session CRUD
   /api/responses        - Response storage
   ```

### Phase 2: Advanced Features (Week 3-4)

1. **Review & Fix Interface**
   - Side-by-side comparison
   - Override functionality
   - Confidence indicators
   - Explainability viewer

2. **Adaptive Pacing Engine**
   ```typescript
   // src/lib/adaptive-pacing.ts
   class AdaptivePacingEngine {
     determineMode(metrics: PacingMetrics): PacingMode
     adjustQuestionFlow(session: Session): Question[]
   }
   ```

3. **Analytics Dashboard**
   - Completion rates
   - Time metrics
   - Response quality
   - Drop-off analysis

4. **Export & Integrations**
   - CSV/JSON export
   - Webhook system
   - Zapier integration
   - Real-time notifications

### Phase 3: Multi-Channel (Week 5-6)

1. **Email/SMS Followups**
   - Twilio integration
   - SendGrid/Postmark setup
   - Template system
   - One-tap reply links

2. **Continuity System**
   - Cross-device tokens
   - State synchronization
   - Resume detection

3. **PWA Implementation**
   - Service worker
   - Offline mode
   - Install prompts
   - Push notifications

### Phase 4: Enterprise Features (Week 7-8)

1. **Privacy & Compliance**
   - PII redaction engine
   - Data retention policies
   - Audit log viewer
   - GDPR tools

2. **Advanced AI Features**
   - On-device VAD
   - Sentiment analysis
   - Multi-language support
   - Custom model fine-tuning

3. **Performance Optimization**
   - Edge function deployment
   - Media CDN
   - Query optimization
   - Caching strategy

## 🏗️ Architecture Details

### Data Flow

```
User Input (Voice/Text)
    ↓
Voice Recorder / Input Field
    ↓
ASR Service (Whisper)
    ↓
Shorthand Expander
    ↓
Field Mapper (GPT-4)
    ↓
Validation & Storage
    ↓
Review & Fix (if needed)
    ↓
Final Submission
```

### Database Schema Highlights

```sql
- User & Organization (multi-tenant)
- Form (schema JSON with questions)
- FormSession (with magic tokens)
- Response (with raw audio, transcript, mapped JSON)
- Followup (scheduled communications)
- Analytics (metrics tracking)
- AuditLog (compliance)
```

### API Architecture

- **Next.js Route Handlers** for REST endpoints
- **Server Actions** for form submissions
- **Edge Functions** for low-latency operations
- **WebSocket/SSE** for real-time updates

## 🔧 Development Workflow

### Setup Local Environment

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your credentials

# 3. Set up database
docker run -d \
  --name busyform-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=busyform \
  -p 5432:5432 \
  postgres:15

# 4. Run migrations
npx prisma generate
npx prisma db push

# 5. Start development server
npm run dev
```

### Testing Strategy

```bash
# Unit tests
npm run test

# E2E tests (to be added)
npm run test:e2e

# Type checking
npm run type-check

# Linting
npm run lint
```

### Code Organization

```
src/
├── app/                    # Next.js pages
│   ├── (auth)/            # Auth pages group
│   ├── (dashboard)/       # Dashboard pages group
│   ├── api/               # API routes
│   └── s/[token]/         # Public session pages
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form-specific components
│   └── dashboard/        # Dashboard components
├── lib/                   # Core libraries
│   ├── types.ts          # TypeScript types
│   ├── prisma.ts         # Database client
│   ├── asr-service.ts    # Voice transcription
│   ├── shorthand-expander.ts
│   ├── field-mapper.ts
│   ├── adaptive-pacing.ts (TODO)
│   └── magic-links.ts    (TODO)
└── hooks/                 # Custom React hooks
```

## 📊 Metrics & Monitoring

### Key Metrics to Track

1. **Performance**
   - ASR latency (target: <400ms)
   - Page load time (target: <1s)
   - API response time (target: <200ms)

2. **User Experience**
   - Completion rate (target: >80%)
   - Time to complete (track by form)
   - Drop-off points

3. **AI Quality**
   - Transcription accuracy
   - Field mapping confidence
   - Override rate (corrections by users)

### Observability Stack

```typescript
// TODO: Implement
- OpenTelemetry for tracing
- Prometheus for metrics
- Grafana for dashboards
- Sentry for error tracking
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Link project
vercel link

# 3. Add environment variables
vercel env add DATABASE_URL
vercel env add OPENAI_API_KEY
# ... add all required env vars

# 4. Deploy
vercel --prod
```

### Docker (Self-hosted)

```dockerfile
# TODO: Create Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "start"]
```

## 🔐 Security Considerations

1. **Authentication**
   - Use NextAuth.js for session management
   - Implement rate limiting
   - Add CSRF protection

2. **Data Protection**
   - Encrypt sensitive fields at rest
   - Use signed URLs for media
   - Implement RLS in database

3. **API Security**
   - API key rotation
   - Request signing
   - Input validation with Zod

## 📝 Code Standards

### TypeScript

- Strict mode enabled
- No `any` types (use `unknown` if needed)
- Proper error handling
- JSDoc for public APIs

### React

- Functional components with hooks
- Server Components by default
- Client Components only when needed
- Proper loading/error boundaries

### CSS

- Tailwind utility classes
- CSS variables for theming
- Mobile-first responsive design
- Dark mode support

## 🐛 Known Issues & TODOs

1. **High Priority**
   - [ ] Add authentication system
   - [ ] Implement form builder UI
   - [ ] Create API routes for core features
   - [ ] Add proper error handling

2. **Medium Priority**
   - [ ] Implement adaptive pacing
   - [ ] Add export functionality
   - [ ] Create analytics dashboard
   - [ ] Build integration system

3. **Low Priority**
   - [ ] Add multi-language support
   - [ ] Implement on-device ASR
   - [ ] Create mobile apps
   - [ ] Add advanced analytics

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [OpenAI API Reference](https://platform.openai.com/docs)
- [WebAudio API Guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Framer Motion](https://www.framer.com/motion/)

## 🤝 Contributing Guidelines

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Update documentation
6. Submit a pull request

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

## 📧 Support

For questions or issues:
- GitHub Issues: https://github.com/Thabhelo/busyform/issues
- Email: support@busyform.com

---

**Last Updated**: 2025-10-08
**Version**: 0.1.0 (Initial Implementation)
