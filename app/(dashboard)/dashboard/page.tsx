import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.firstName || 'there'}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your marketing automation.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border bg-background p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Active Clients
          </div>
          <div className="mt-2 text-3xl font-bold">0</div>
          <p className="mt-1 text-xs text-muted-foreground">
            +0 from last month
          </p>
        </div>
        <div className="rounded-lg border bg-background p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Content Generated
          </div>
          <div className="mt-2 text-3xl font-bold">0</div>
          <p className="mt-1 text-xs text-muted-foreground">
            +0 from last month
          </p>
        </div>
        <div className="rounded-lg border bg-background p-6">
          <div className="text-sm font-medium text-muted-foreground">
            Pending Approval
          </div>
          <div className="mt-2 text-3xl font-bold">0</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Review and publish
          </p>
        </div>
        <div className="rounded-lg border bg-background p-6">
          <div className="text-sm font-medium text-muted-foreground">
            SEO Score Avg
          </div>
          <div className="mt-2 text-3xl font-bold">--</div>
          <p className="mt-1 text-xs text-muted-foreground">
            Across all content
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-lg border bg-background p-6">
        <h2 className="mb-4 text-xl font-semibold">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <button className="rounded-lg border p-4 text-left hover:bg-accent">
            <div className="mb-2 text-2xl">✍️</div>
            <div className="font-medium">Generate Content</div>
            <p className="text-sm text-muted-foreground">
              Create a new blog post with AI
            </p>
          </button>
          <button className="rounded-lg border p-4 text-left hover:bg-accent">
            <div className="mb-2 text-2xl">👥</div>
            <div className="font-medium">Add Client</div>
            <p className="text-sm text-muted-foreground">
              Set up a new client account
            </p>
          </button>
          <button className="rounded-lg border p-4 text-left hover:bg-accent">
            <div className="mb-2 text-2xl">🔗</div>
            <div className="font-medium">Connect Integrations</div>
            <p className="text-sm text-muted-foreground">
              Link Google Analytics, Ads, etc.
            </p>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border bg-background p-6">
        <h2 className="mb-4 text-xl font-semibold">Recent Activity</h2>
        <div className="text-center text-muted-foreground py-8">
          <p>No recent activity yet.</p>
          <p className="text-sm">
            Start by adding a client or generating content.
          </p>
        </div>
      </div>
    </div>
  );
}
