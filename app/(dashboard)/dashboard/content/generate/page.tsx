'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Client {
  id: string;
  name: string;
  industry: string | null;
}

export default function GenerateContentPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [formData, setFormData] = useState({
    clientId: '',
    topic: '',
    keywords: '',
    tone: 'professional',
  });
  const [generatedContent, setGeneratedContent] = useState<any>(null);

  useEffect(() => {
    // Fetch clients
    fetch('/api/clients')
      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        if (data.length > 0) {
          setFormData((prev) => ({ ...prev, clientId: data[0].id }));
        }
      })
      .catch((err) => console.error('Failed to fetch clients:', err));
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setGeneratedContent(null);

    try {
      const selectedClient = clients.find((c) => c.id === formData.clientId);
      if (!selectedClient) throw new Error('No client selected');

      // Get organization ID from first client (simplified for now)
      const organizationId = 'temp'; // Will be handled by backend

      const response = await fetch('/api/content/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: formData.topic,
          keywords: formData.keywords.split(',').map((k) => k.trim()),
          clientId: formData.clientId,
          organizationId,
          tone: formData.tone,
          industry: selectedClient.industry || undefined,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate content');

      const data = await response.json();
      setGeneratedContent(data);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (clients.length === 0) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>No clients found</CardTitle>
            <CardDescription>
              You need to add a client before generating content.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/dashboard/clients/new')}>
              Add Your First Client
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Generate Content with AI
        </h1>
        <p className="text-muted-foreground">
          Create SEO-optimized blog posts in seconds. AI proposes, you approve.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Generation Form */}
        <Card>
          <CardHeader>
            <CardTitle>Content Parameters</CardTitle>
            <CardDescription>
              Tell the AI what kind of content to create.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="client">Client *</Label>
                <select
                  id="client"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={formData.clientId}
                  onChange={(e) =>
                    setFormData({ ...formData, clientId: e.target.value })
                  }
                >
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="topic">Topic / Title *</Label>
                <Input
                  id="topic"
                  required
                  placeholder="e.g., Benefits of Home Oxygen Therapy"
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData({ ...formData, topic: e.target.value })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  The main subject of your blog post
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Target Keywords *</Label>
                <Textarea
                  id="keywords"
                  required
                  placeholder="e.g., oxygen concentrator, COPD treatment, home medical equipment"
                  value={formData.keywords}
                  onChange={(e) =>
                    setFormData({ ...formData, keywords: e.target.value })
                  }
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  Comma-separated keywords for SEO optimization
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Tone</Label>
                <select
                  id="tone"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={formData.tone}
                  onChange={(e) =>
                    setFormData({ ...formData, tone: e.target.value })
                  }
                >
                  <option value="professional">Professional</option>
                  <option value="conversational">Conversational</option>
                  <option value="educational">Educational</option>
                  <option value="friendly">Friendly</option>
                </select>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? 'Generating...' : 'Generate Content'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Preview / Results */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Content</CardTitle>
            <CardDescription>
              {generatedContent
                ? 'Review and edit before publishing'
                : 'Content will appear here after generation'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="text-4xl mb-4">🦎</div>
                  <p className="text-sm text-muted-foreground">
                    Generating your content...
                  </p>
                </div>
              </div>
            ) : generatedContent ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-muted p-4">
                  <div className="text-sm font-medium mb-2">SEO Score</div>
                  <div className="text-3xl font-bold">
                    {generatedContent.seoScore}/100
                  </div>
                </div>
                <div className="prose prose-sm max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-xs">
                    {generatedContent.content}
                  </pre>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => router.push('/dashboard/content')}
                    className="flex-1"
                  >
                    View in Library
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setGeneratedContent(null);
                      setFormData({ ...formData, topic: '', keywords: '' });
                    }}
                  >
                    Generate Another
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>Fill out the form and click "Generate Content"</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Tips for Better Results</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              ✓ Be specific with your topic (e.g., "How to Choose a CPAP
              Machine" vs "CPAP")
            </li>
            <li>
              ✓ Include 3-5 target keywords that your client wants to rank for
            </li>
            <li>
              ✓ Match the tone to your client's brand voice
            </li>
            <li>
              ✓ Review and edit the generated content before publishing
            </li>
            <li>
              ✓ The AI is good, but you're the expert—add your insights!
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
