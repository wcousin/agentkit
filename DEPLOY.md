# Deployment Guide - Railway

This guide will help you deploy AgentKit to Railway in under 10 minutes.

## Prerequisites

- GitHub account (already done ✅)
- Railway account (sign up at railway.app with GitHub)
- Clerk account (clerk.com)
- Stripe account (stripe.com - test mode is fine)
- OpenAI API key (platform.openai.com)

---

## Step 1: Set Up Railway

1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Select "Deploy from GitHub repo"
4. Choose `wcousin/agentkit`
5. Railway will detect Next.js automatically

---

## Step 2: Add PostgreSQL Database

1. In your Railway project, click "New"
2. Select "Database" → "Add PostgreSQL"
3. Railway will create a database and set `DATABASE_URL` automatically

---

## Step 3: Set Up Clerk (Authentication)

1. Go to [clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Get your keys from "API Keys" section:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (starts with `pk_`)
   - `CLERK_SECRET_KEY` (starts with `sk_`)

4. Configure Clerk URLs:
   - In Clerk dashboard → "Paths"
   - Set Sign-in URL: `/sign-in`
   - Set Sign-up URL: `/sign-up`
   - Set After sign-in URL: `/dashboard`
   - Set After sign-up URL: `/dashboard`

5. Set up Clerk webhook (for user sync):
   - In Clerk dashboard → "Webhooks" → "Add Endpoint"
   - URL: `https://your-app.railway.app/api/webhooks/clerk`
   - Subscribe to: `user.created`, `user.updated`, `user.deleted`
   - Copy the signing secret (starts with `whsec_`)

---

## Step 4: Set Up Stripe (Payments)

1. Go to [stripe.com](https://stripe.com) and create an account
2. Switch to "Test Mode" (toggle in top right)
3. Get your keys from "Developers" → "API Keys":
   - `STRIPE_SECRET_KEY` (starts with `sk_test_`)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (starts with `pk_test_`)

4. Create products & prices (optional for MVP):
   - Go to "Products" → "Add Product"
   - Create "Starter" ($299/month)
   - Create "Pro" ($599/month)
   - Create "Enterprise" (custom pricing)
   - Copy each price ID (starts with `price_`)

5. Set up Stripe webhook:
   - "Developers" → "Webhooks" → "Add endpoint"
   - URL: `https://your-app.railway.app/api/webhooks/stripe`
   - Select events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
   - Copy the signing secret (starts with `whsec_`)

---

## Step 5: Get OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Create an account / sign in
3. Go to "API Keys" → "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Add credit ($5-10 is enough for testing)

---

## Step 6: Add Environment Variables to Railway

In your Railway project, click on your app → "Variables" → "Raw Editor"

Paste this and fill in your actual values:

```bash
# Database (already set by Railway automatically)
# DATABASE_URL=postgresql://...

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Stripe
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_PRICE_ID_STARTER=price_xxxxx
STRIPE_PRICE_ID_PRO=price_xxxxx
STRIPE_PRICE_ID_ENTERPRISE=price_xxxxx

# OpenAI
OPENAI_API_KEY=sk-xxxxx

# App
NEXT_PUBLIC_APP_URL=https://your-app.railway.app
NODE_ENV=production
```

---

## Step 7: Deploy!

Railway will automatically:
1. Install dependencies
2. Run `npx prisma generate`
3. Run database migrations
4. Build Next.js
5. Deploy your app

Check the "Deployments" tab for progress. First deploy takes ~3-5 minutes.

Once done, click "View Deployment" to see your live app!

---

## Step 8: Initial Setup

1. Visit your app URL
2. Click "Sign Up"
3. Create your account
4. You'll be redirected to the dashboard
5. Add your first client
6. Generate your first piece of content!

---

## Common Issues

### Database Migrations Not Running

If you see Prisma errors, manually run migrations:

```bash
# In Railway, open the app → "Shell"
npx prisma migrate deploy
```

### Clerk Webhook Not Working

- Make sure the webhook URL is correct (ends with `/api/webhooks/clerk`)
- Check the signing secret is set correctly
- View webhook logs in Clerk dashboard

### Stripe Webhook Not Working

- Same as Clerk - check URL and signing secret
- View webhook logs in Stripe dashboard

### OpenAI Errors

- Make sure you have credit on your OpenAI account
- Check the API key is correct
- Look at Railway logs for specific error messages

---

## Next Steps

- Invite team members via Clerk
- Create Stripe products for real subscriptions
- Connect Google Analytics, Search Console (coming soon)
- White-label with your agency's branding

---

**Need help?** Check Railway logs or reach out to Larry 🦎

Built with OpenClaw AI Agent
