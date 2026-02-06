import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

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

    // Get user's first organization (or create one if none exists)
    let membership = await db.organizationMember.findFirst({
      where: { userId },
      include: { organization: true },
    });

    if (!membership) {
      // Create a default organization for the user
      const user = await db.user.upsert({
        where: { clerkId: userId },
        update: {},
        create: {
          clerkId: userId,
          email: '', // Will be updated via Clerk webhook
        },
      });

      const organization = await db.organization.create({
        data: {
          name: 'My Agency',
          slug: `org-${Date.now()}`,
        },
      });

      membership = await db.organizationMember.create({
        data: {
          userId: user.id,
          organizationId: organization.id,
          role: 'OWNER',
        },
        include: { organization: true },
      });
    }

    // Create the client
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

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const memberships = await db.organizationMember.findMany({
      where: { userId },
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
    console.error('Clients fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch clients' },
      { status: 500 }
    );
  }
}
