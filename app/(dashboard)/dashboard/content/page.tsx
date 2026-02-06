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

  // Get user's organizations and content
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

  const statusVariant = (status: string) => {
    switch (status) {
      case 'DRAFT':
        return 'secondary';
      case 'PENDING_APPROVAL':
        return 'warning';
      case 'APPROVED':
        return 'success';
      case 'PUBLISHED':
        return 'success';
      case 'REJECTED':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Library</h1>
          <p className="text-muted-foreground">
            AI-generated content ready for review and publishing.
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
              Generate your first piece of AI-powered content.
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
                      <Badge
                        variant={
                          item.seoScore >= 80
                            ? 'success'
                            : item.seoScore >= 60
                            ? 'warning'
                            : 'danger'
                        }
                      >
                        SEO: {item.seoScore}/100
                      </Badge>
                    )}
                    <Badge variant={statusVariant(item.status)}>
                      {item.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground line-clamp-2">
                    {item.content.substring(0, 200)}...
                  </div>
                  {item.targetKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.targetKeywords.map((keyword, idx) => (
                        <Badge key={idx} variant="secondary">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Link href={`/dashboard/content/${item.id}`}>
                      <Button variant="outline" size="sm">
                        View & Edit
                      </Button>
                    </Link>
                    {item.status === 'PENDING_APPROVAL' && (
                      <>
                        <Button size="sm">Approve</Button>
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
