import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="text-2xl">🦎</span>
              <span className="text-xl font-bold">AgentKit</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/dashboard"
                className="text-sm font-medium hover:text-primary"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/clients"
                className="text-sm font-medium hover:text-primary"
              >
                Clients
              </Link>
              <Link
                href="/dashboard/content"
                className="text-sm font-medium hover:text-primary"
              >
                Content
              </Link>
              <Link
                href="/dashboard/settings"
                className="text-sm font-medium hover:text-primary"
              >
                Settings
              </Link>
            </nav>
          </div>
          <UserButton afterSignOutUrl="/" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-muted/50">
        <div className="container mx-auto px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
