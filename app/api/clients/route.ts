import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user
    const user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json([]);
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

    return NextResponse.json(clients);
  } catch (error) {
    console.error('Fetch clients error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch clients' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { name, domain, industry } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Client name is required' },
        { status: 400 }
      );
    }

    // Get or create user in database
    let user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      const clerkUser = await auth();
      user = await db.user.create({
        data: {
          clerkId: userId,
          email: clerkUser.sessionClaims?.email as string || '',
        },
      });
    }

    // Get user's first organization (or create one)
    let membership = await db.organizationMember.findFirst({
      where: { userId: user.id },
      include: { organization: true },
    });

    if (!membership) {
      // Create default organization for user
      const org = await db.organization.create({
        data: {
          name: `${user.email}'s Agency`,
          slug: `${user.email.split('@')[0]}-${Date.now()}`,
        },
      });

      membership = await db.organizationMember.create({
        data: {
          userId: user.id,
          organizationId: org.id,
          role: 'OWNER',
        },
        include: { organization: true },
      });
    }

    // Create client
    const client = await db.client.create({
      data: {
        name,
        domain: domain || null,
        industry: industry || null,
        organizationId: membership.organization.id,
      },
    });

    return NextResponse.json(client);
  } catch (error) {
    console.error('Client creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create client' },
      { status: 500 }
    );
  }
}
