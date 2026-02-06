import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY is not set');
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateBlogPost({
  topic,
  keywords,
  tone = 'professional',
  industry,
}: {
  topic: string;
  keywords: string[];
  tone?: string;
  industry?: string;
}) {
  const prompt = `Write a comprehensive blog post about "${topic}" for a ${industry || 'business'}.

Target keywords: ${keywords.join(', ')}
Tone: ${tone}

Requirements:
- 800-1200 words
- SEO-optimized with natural keyword placement
- Include an engaging introduction
- Use subheadings (H2, H3)
- Include actionable takeaways
- Write in markdown format

Blog post:`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'You are an expert content writer and SEO specialist.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  const content = completion.choices[0]?.message?.content || '';
  
  // Calculate basic SEO score (0-100)
  const seoScore = calculateSeoScore(content, keywords);

  return {
    content,
    seoScore,
    wordCount: content.split(/\s+/).length,
  };
}

function calculateSeoScore(content: string, keywords: string[]): number {
  let score = 50; // Base score

  const contentLower = content.toLowerCase();
  const wordCount = content.split(/\s+/).length;

  // Check word count (800-1200 is ideal)
  if (wordCount >= 800 && wordCount <= 1200) {
    score += 10;
  } else if (wordCount >= 600) {
    score += 5;
  }

  // Check for keywords
  const keywordsFound = keywords.filter(kw => 
    contentLower.includes(kw.toLowerCase())
  );
  score += (keywordsFound.length / keywords.length) * 20;

  // Check for headers
  const hasHeaders = /#{1,3}\s+/.test(content);
  if (hasHeaders) score += 10;

  // Check for lists
  const hasLists = /[-*]\s+/.test(content) || /\d+\.\s+/.test(content);
  if (hasLists) score += 10;

  return Math.min(100, Math.round(score));
}

export { openai };
