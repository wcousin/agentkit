import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

export const PLANS = {
  STARTER: {
    name: 'Starter',
    price: 29900, // $299 in cents
    priceId: process.env.STRIPE_PRICE_ID_STARTER!,
    features: [
      'Up to 5 clients',
      '50 AI-generated posts/month',
      'Basic analytics',
      'Email support',
    ],
  },
  PRO: {
    name: 'Pro',
    price: 59900, // $599 in cents
    priceId: process.env.STRIPE_PRICE_ID_PRO!,
    features: [
      'Up to 20 clients',
      '200 AI-generated posts/month',
      'Advanced analytics',
      'Google integrations',
      'Priority support',
    ],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: 0, // Custom pricing
    priceId: process.env.STRIPE_PRICE_ID_ENTERPRISE!,
    features: [
      'Unlimited clients',
      'Unlimited content',
      'Custom integrations',
      'Dedicated support',
      'White-label options',
    ],
  },
};
