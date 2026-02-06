import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateBlogPost } from '@/lib/openai';

export async function POST(req: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { topic, keywords, clientId, tone, industry } = body;

    if (!topic || !keywords || !clientId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user
    const user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get client and verify access
    const client = await db.client.findUnique({
      where: { id: clientId },
      include: { organization: true },
    });

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    // Verify user has access to this organization
    const membership = await db.organizationMember.findFirst({
      where: {
        userId: user.id,
        organizationId: client.organizationId,
      },
    });

    if (!membership) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Generate content with AI
    const { content, seoScore } = await generateBlogPost({
      topic,
      keywords,
      tone,
      industry: industry || client.industry || undefined,
    });

    // Save to database
    const contentGeneration = await db.contentGeneration.create({
      data: {
        title: topic,
        content,
        contentType: 'BLOG_POST',
        status: 'PENDING_APPROVAL',
        targetKeywords: keywords,
        seoScore,
        organizationId: client.organizationId,
        clientId: client.id,
      },
    });

    return NextResponse.json(contentGeneration);
  } catch (error) {
    console.error('Content generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
