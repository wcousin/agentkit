import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🦎</span>
            <span className="text-xl font-bold">AgentKit</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight">
            Your AI Marketing Team Member
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-muted-foreground">
            AgentKit automates the tedious parts of digital marketing—content
            creation, SEO optimization, ad testing—while keeping you in control.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="border-t bg-muted/50 py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Built for Agencies
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-lg border bg-background p-6">
                <div className="mb-4 text-4xl">✍️</div>
                <h3 className="mb-2 text-xl font-semibold">
                  AI Content Generation
                </h3>
                <p className="text-muted-foreground">
                  Generate SEO-optimized blog posts, ad copy, and social content
                  in seconds. AI proposes, you approve.
                </p>
              </div>
              <div className="rounded-lg border bg-background p-6">
                <div className="mb-4 text-4xl">📊</div>
                <h3 className="mb-2 text-xl font-semibold">Smart Analytics</h3>
                <p className="text-muted-foreground">
                  Connect Google Analytics, Search Console, and Ads. Get
                  automated insights and recommendations.
                </p>
              </div>
              <div className="rounded-lg border bg-background p-6">
                <div className="mb-4 text-4xl">🎯</div>
                <h3 className="mb-2 text-xl font-semibold">
                  Campaign Automation
                </h3>
                <p className="text-muted-foreground">
                  Automatically test ad variations, optimize budgets, and scale
                  winners. Save hours every week.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold">
              Simple, Transparent Pricing
            </h2>
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-xl font-semibold">Starter</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">$299</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
                  <li>✓ Up to 5 clients</li>
                  <li>✓ 50 AI posts/month</li>
                  <li>✓ Basic analytics</li>
                  <li>✓ Email support</li>
                </ul>
                <Button className="w-full" variant="outline">
                  Get Started
                </Button>
              </div>
              <div className="rounded-lg border-2 border-primary p-6">
                <div className="mb-2 text-xs font-semibold uppercase text-primary">
                  Most Popular
                </div>
                <h3 className="mb-2 text-xl font-semibold">Pro</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">$599</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
                  <li>✓ Up to 20 clients</li>
                  <li>✓ 200 AI posts/month</li>
                  <li>✓ Advanced analytics</li>
                  <li>✓ Google integrations</li>
                  <li>✓ Priority support</li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </div>
              <div className="rounded-lg border p-6">
                <h3 className="mb-2 text-xl font-semibold">Enterprise</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
                <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
                  <li>✓ Unlimited clients</li>
                  <li>✓ Unlimited content</li>
                  <li>✓ Custom integrations</li>
                  <li>✓ Dedicated support</li>
                  <li>✓ White-label options</li>
                </ul>
                <Button className="w-full" variant="outline">
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 AgentKit. Built with 🦎 by Larry.</p>
        </div>
      </footer>
    </div>
  );
}
