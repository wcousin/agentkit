import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function ClientsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  // Get user
  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) {
    return (
      <div>
        <p>User not found. Please sign out and sign in again.</p>
      </div>
    );
  }

  // Get user's organizations and clients
  const memberships = await db.organizationMember.findMany({
    where: { userId: user.id },
    include: {
      organization: {
        include: {
          clients: {
            orderBy: { createdAt: 'desc' },
          },
        },
      },
    },
  });

  const clients = memberships.flatMap((m) => m.organization.clients);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clients</h1>
          <p className="text-muted-foreground">
            Manage your agency clients and their digital presence.
          </p>
        </div>
        <Link href="/dashboard/clients/new">
          <Button>Add Client</Button>
        </Link>
      </div>

      {clients.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No clients yet</CardTitle>
            <CardDescription>
              Get started by adding your first client.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/clients/new">
              <Button>Add Your First Client</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <Card key={client.id}>
              <CardHeader>
                <CardTitle className="text-xl">{client.name}</CardTitle>
                <CardDescription>
                  {client.domain || 'No domain set'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {client.industry && (
                    <Badge variant="secondary">{client.industry}</Badge>
                  )}
                  <div className="mt-4 space-y-1 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        Google Analytics
                      </span>
                      <Badge
                        variant={
                          client.googleAnalyticsConnected
                            ? 'success'
                            : 'secondary'
                        }
                      >
                        {client.googleAnalyticsConnected
                          ? 'Connected'
                          : 'Not Connected'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">
                        Search Console
                      </span>
                      <Badge
                        variant={
                          client.searchConsoleConnected
                            ? 'success'
                            : 'secondary'
                        }
                      >
                        {client.searchConsoleConnected
                          ? 'Connected'
                          : 'Not Connected'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Google Ads</span>
                      <Badge
                        variant={
                          client.googleAdsConnected ? 'success' : 'secondary'
                        }
                      >
                        {client.googleAdsConnected
                          ? 'Connected'
                          : 'Not Connected'}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Link href={`/dashboard/clients/${client.id}`}>
                      <Button variant="outline" className="w-full">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
