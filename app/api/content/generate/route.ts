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
    const { topic, keywords, clientId, organizationId, tone, industry } = body;

    if (!topic || !keywords || !clientId || !organizationId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify user has access to this organization
    const membership = await db.organizationMember.findFirst({
      where: {
        userId,
        organizationId,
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
      industry,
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
        organizationId,
        clientId,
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
