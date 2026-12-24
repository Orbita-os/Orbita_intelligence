# ORBITA INTELLIGENCE — v1.0

A full-stack educational AI workspace built with Next.js, TypeScript, the OpenAI Responses API and Supabase.

## Included in this package

- Premium responsive dark interface
- Supabase email/password authentication
- Protected workspace routes
- OpenAI Responses API streaming chat
- Explain, Problem Solver and Learning Studio modes
- Class/subject context controls
- NCERT Explorer linking to the official NCERT textbook portal
- Private conversation persistence
- Saved-answer library with a working save action
- Recent conversation navigation
- Supabase SQL schema with Row Level Security
- Server-only OpenAI API key configuration

## Important first-release limitations

1. NCERT Explorer is an official-link directory, not a copy of NCERT books.
2. The AI does not automatically have access to every NCERT textbook. It must not claim exact textbook verification unless the source text is actually provided and checked.
4. The Progress page currently shows basic conversation counts, not validated mastery analytics.
5. Usage metering and production-grade abuse prevention should be added before public launch.
6. No API key or Supabase credentials are included.

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project
- An OpenAI API project with API access and billing/permissions configured by an authorised adult where required

## 1. Install

```bash
npm install
```

## 2. Configure environment variables

Copy `.env.example` to `.env.local`.

Fill in:

```env
OPENAI_API_KEY=your_server_side_api_key
OPENAI_MODEL=gpt-6.3-astra

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Use a model name that is actually enabled for your OpenAI API project. If the example model is unavailable to your project, change `OPENAI_MODEL` to an available model.

**Never put `OPENAI_API_KEY` in a variable beginning with `NEXT_PUBLIC_`. Never commit `.env.local` to GitHub.**

## 3. Configure Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Run `supabase/migrations/001_initial_schema.sql`.
4. Copy the Project URL and publishable key into `.env.local`.
5. In Authentication settings, configure the local redirect URL:
   `http://localhost:3000/auth/callback`
6. For production, add your deployed domain and callback URL to the Supabase Auth URL configuration.
7. Email confirmation settings depend on your Supabase project configuration.

The migration enables Row Level Security so users can only access their own records.

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

Create an account, confirm the email if required, then sign in.

## 5. Production build

```bash
npm run build
npm run start
```

Deploy to a Node.js-compatible host such as Vercel. GitHub Pages cannot run this Next.js server backend or protect the OpenAI key.

## 6. Before public launch

- Add a per-user and per-IP rate limiter.
- Add token and cost budgets.
- Add account deletion and data export.
- Test Row Level Security with two separate accounts.
- Configure production auth redirects and email delivery.
- Add monitoring and privacy disclosures.
- Add tests for interrupted streams, API errors and invalid sessions.
- Review current OpenAI and Supabase pricing, terms and age/account requirements.

## Official documentation

- OpenAI Responses API: https://developers.openai.com/api/docs/quickstart
- OpenAI streaming: https://developers.openai.com/api/docs/guides/streaming-responses
- Supabase Next.js Auth: https://supabase.com/docs/guides/auth/quickstarts/nextjs
- NCERT textbooks: https://ncert.nic.in/textbook.php
