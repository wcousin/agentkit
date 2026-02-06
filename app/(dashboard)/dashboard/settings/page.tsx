import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function SettingsPage() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId) {
    redirect('/sign-in');
  }

  // Get user's organization and subscription info
  const membership = await db.organizationMember.findFirst({
    where: { userId },
    include: {
      organization: true,
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, subscription, and integrations.
        </p>
      </div>

      {/* Account */}
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your personal account information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="text-sm font-medium">Name</div>
            <div className="text-sm text-muted-foreground">
              {user?.firstName} {user?.lastName}
            </div>
          </div>
          <div>
            <div className="text-sm font-medium">Email</div>
            <div className="text-sm text-muted-foreground">
              {user?.emailAddresses[0]?.emailAddress}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Organization */}
      {membership && (
        <Card>
          <CardHeader>
            <CardTitle>Organization</CardTitle>
            <CardDescription>
              Your organization and subscription details.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm font-medium">Organization Name</div>
              <div className="text-sm text-muted-foreground">
                {membership.organization.name}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium">Subscription Status</div>
              <div className="mt-1">
                <Badge
                  variant={
                    membership.organization.subscriptionStatus === 'ACTIVE'
                      ? 'success'
                      : membership.organization.subscriptionStatus === 'TRIAL'
                      ? 'warning'
                      : 'danger'
                  }
                >
                  {membership.organization.subscriptionStatus}
                </Badge>
              </div>
            </div>
            {membership.organization.subscriptionPlan && (
              <div>
                <div className="text-sm font-medium">Plan</div>
                <div className="text-sm text-muted-foreground">
                  {membership.organization.subscriptionPlan}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Integrations */}
      <Card>
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
          <CardDescription>
            Connect your Google accounts for enhanced features.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Google Analytics</div>
                <div className="text-sm text-muted-foreground">
                  Track website traffic and user behavior
                </div>
              </div>
              <Badge variant="secondary">Coming Soon</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Google Search Console</div>
                <div className="text-sm text-muted-foreground">
                  Monitor SEO performance and rankings
                </div>
              </div>
              <Badge variant="secondary">Coming Soon</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Google Ads</div>
                <div className="text-sm text-muted-foreground">
                  Manage and optimize ad campaigns
                </div>
              </div>
              <Badge variant="secondary">Coming Soon</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card>
        <CardHeader>
          <CardTitle>API Configuration</CardTitle>
          <CardDescription>
            Required API keys are configured by your administrator.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span>OpenAI API</span>
              <Badge
                variant={process.env.OPENAI_API_KEY ? 'success' : 'danger'}
              >
                {process.env.OPENAI_API_KEY ? 'Configured' : 'Missing'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Stripe API</span>
              <Badge
                variant={process.env.STRIPE_SECRET_KEY ? 'success' : 'danger'}
              >
                {process.env.STRIPE_SECRET_KEY ? 'Configured' : 'Missing'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Clerk Auth</span>
              <Badge
                variant={process.env.CLERK_SECRET_KEY ? 'success' : 'danger'}
              >
                {process.env.CLERK_SECRET_KEY ? 'Configured' : 'Missing'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
