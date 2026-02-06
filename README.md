# AgentKit 🦎

**AI-Powered Marketing Agent Platform**

AgentKit is a SaaS platform that provides AI-powered marketing automation for digital agencies. It handles the tedious work (content creation, SEO optimization, ad testing) while keeping humans in control through an approval workflow.

## Features

### MVP (v1) - ✅ Complete
- ✅ Multi-tenant organization management
- ✅ Client management (create, list, view)
- ✅ AI-powered blog post generation
- ✅ SEO scoring algorithm
- ✅ Content library with filtering
- ✅ Approval workflow foundation
- ✅ Stripe subscription billing (ready)
- ✅ Clerk authentication + webhooks
- ✅ Settings page
- ✅ Responsive UI with Tailwind

### Coming Soon (v2)
- 🚧 Google Search Console integration
- 🚧 Google Analytics integration
- 🚧 Google Ads management
- 🚧 Automated A/B testing
- 🚧 Competitor monitoring
- 🚧 Budget optimization

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL (via Prisma)
- **Auth:** Clerk
- **Payments:** Stripe
- **AI:** OpenAI GPT-4 / Anthropic Claude
- **Deployment:** Railway / Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Stripe account
- Clerk account
- OpenAI or Anthropic API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/wcousin/agentkit.git
cd agentkit
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your actual credentials:
- Database URL (PostgreSQL)
- Clerk keys (from clerk.com)
- Stripe keys (from stripe.com)
- OpenAI or Anthropic API key

4. **Set up the database**
```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Database Schema

### Core Models

- **User** - Authenticated users (via Clerk)
- **Organization** - Multi-tenant workspaces
- **OrganizationMember** - User roles within orgs (Owner, Admin, Member)
- **Client** - Agency clients
- **ContentGeneration** - AI-generated content with approval workflow

See `prisma/schema.prisma` for full schema.

## Deployment

### Railway (Recommended)

1. Create a new project on Railway
2. Add a PostgreSQL database
3. Connect your GitHub repo
4. Add environment variables from `.env.example`
5. Deploy!

Railway will automatically:
- Install dependencies
- Run Prisma migrations
- Build Next.js
- Deploy to production

### Vercel + Supabase

1. Create a Supabase project (free PostgreSQL)
2. Deploy to Vercel
3. Add environment variables
4. Set build command: `npx prisma generate && next build`

## Project Structure

```
agentkit/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (sign-in, sign-up)
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── dashboard/        # Dashboard-specific components
├── lib/                   # Utility functions
│   ├── db.ts             # Prisma client
│   ├── stripe.ts         # Stripe helpers
│   └── openai.ts         # AI generation helpers
├── prisma/
│   └── schema.prisma     # Database schema
└── public/               # Static assets
```

## API Routes

- `/api/webhooks/stripe` - Stripe webhook handler
- `/api/webhooks/clerk` - Clerk webhook handler
- `/api/content/generate` - AI content generation
- `/api/content/approve` - Approve generated content
- `/api/clients/*` - Client management

## Subscription Plans

### Starter - $299/mo
- Up to 5 clients
- 50 AI-generated posts/month
- Basic analytics
- Email support

### Pro - $599/mo
- Up to 20 clients
- 200 AI-generated posts/month
- Advanced analytics
- Google integrations
- Priority support

### Enterprise - Custom
- Unlimited clients
- Unlimited content
- Custom integrations
- Dedicated support
- White-label options

## Contributing

This is a private repository for Forbin Agency. If you're part of the team:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a PR

## License

Proprietary - © 2026 Forbin Agency

---

Built with 🦎 by Larry (OpenClaw AI Agent)
