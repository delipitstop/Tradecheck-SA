# TradeCheck SA

A production-ready two-sided marketplace connecting South African homeowners with verified local tradespeople.

## Overview

TradeCheck SA enables customers to search, compare, message, book, review and pay trusted tradespeople — while tradespeople can create profiles, get verified, manage leads, send quotes, collect reviews, and manage subscriptions.

## Tech Stack

- **Frontend:** Next.js 14 (App Router, TypeScript, Tailwind CSS)
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL (Neon — serverless)
- **ORM:** Prisma 7
- **Auth:** NextAuth.js v5 (credentials + Google OAuth)
- **Payments:** Integration-ready for PayFast, Yoco, Ozow, Stripe
- **Storage:** Local filesystem (dev) / Cloudflare R2 (production)
- **Maps:** Mapbox / Google Maps integration-ready
- **Email:** Resend

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Neon account (free tier) — [console.neon.tech](https://console.neon.tech)
- Resend account for email (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/delipitstop/Tradecheck-SA.git
cd Tradecheck-SA

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Then edit .env with your credentials
```

### Database Setup

```bash
# Push schema to Neon
npx prisma db push

# Generate Prisma client
npx prisma generate

# Seed with categories + test users
npx prisma db seed
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Customer | testcustomer@tradecheck.co.za | Password123! |
| Tradesperson | testtradesperson@tradecheck.co.za | Password123! |
| Admin | admin@tradecheck.co.za | Password123! |
| Super Admin | superadmin@tradecheck.co.za | Password123! |

## Project Structure

```
├── prisma/
│   ├── schema.prisma      — Full database schema
│   └── seed.ts           — Categories + test data seed
├── src/
│   ├── app/              — Next.js App Router pages
│   │   ├── api/          — API routes
│   │   ├── (auth)/       — Authentication pages
│   │   ├── admin/        — Admin dashboard
│   │   ├── customer/     — Customer portal
│   │   ├── tradesperson/ — Tradesperson portal
│   │   └── (public)/     — Public pages (search, categories, etc.)
│   ├── components/       — Reusable React components
│   └── lib/              — Utilities, auth, validators
├── public/uploads/       — Local file storage (dev)
└── .env.example          — Environment template
```

## Build Phases

- [x] **Phase 1:** Database schema, authentication, roles
- [ ] **Phase 2:** Customer search and tradesperson profiles
- [ ] **Phase 3:** Job posting and quote requests
- [ ] **Phase 4:** Messaging and booking
- [ ] **Phase 5:** Reviews and verification
- [ ] **Phase 6:** Admin dashboard
- [ ] **Phase 7:** Payments and subscriptions
- [ ] **Phase 8:** SEO pages, blog, location pages
- [ ] **Phase 9:** Testing, security, deployment

## Deployment

**Frontend:** Vercel  
**Backend:** Next.js API Routes (co-located on Vercel)  
**Database:** Neon PostgreSQL  
**Storage:** Cloudflare R2  
**Email:** Resend

See PHASE_1_SPEC.md for full architecture documentation.

## License

Proprietary — All rights reserved.
