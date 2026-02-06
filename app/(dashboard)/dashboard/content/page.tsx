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
import { formatDate } from '@/lib/utils';

export default async function ContentPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  // Get user's content across all organizations
  const memberships = await db.organizationMember.findMany({
    where: { userId },
    include: {
      organization: {
        include: {
          contentGenerated: {
            include: {
              client: true,
            },
            orderBy: { createdAt: 'desc' },
            take: 50,
          },
        },
      },
    },
  });

  const content = memberships.flatMap((m) => m.organization.contentGenerated);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return <Badge variant="secondary">Draft</Badge>;
      case 'PENDING_APPROVAL':
        return <Badge variant="warning">Pending Approval</Badge>;
      case 'APPROVED':
        return <Badge variant="success">Approved</Badge>;
      case 'PUBLISHED':
        return <Badge variant="success">Published</Badge>;
      case 'REJECTED':
        return <Badge variant="danger">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Library</h1>
          <p className="text-muted-foreground">
            AI-generated content waiting for your approval.
          </p>
        </div>
        <Link href="/dashboard/content/generate">
          <Button>Generate Content</Button>
        </Link>
      </div>

      {content.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No content yet</CardTitle>
            <CardDescription>
              Start by generating your first piece of content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/content/generate">
              <Button>Generate Content</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {content.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                    <CardDescription>
                      {item.client.name} • {formatDate(item.createdAt)}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.seoScore && (
                      <Badge variant={item.seoScore >= 80 ? 'success' : 'warning'}>
                        SEO: {item.seoScore}/100
                      </Badge>
                    )}
                    {getStatusBadge(item.status)}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {item.content.substring(0, 200)}...
                  </p>
                  {item.targetKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.targetKeywords.map((keyword, i) => (
                        <Badge key={i} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Link href={`/dashboard/content/${item.id}`}>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </Link>
                    {item.status === 'PENDING_APPROVAL' && (
                      <>
                        <Button size="sm" variant="default">
                          Approve
                        </Button>
                        <Button size="sm" variant="outline">
                          Reject
                        </Button>
                      </>
                    )}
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
