'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion, AnimatePresence } from 'motion/react';
import {
  Settings,
  Menu,
  X,
  Database,
  GitCompare,
  Trophy,
  Users,
  Star,
  BookOpen,
  HelpCircle,
  LogOut,
  Search,
  ChevronDown
} from 'lucide-react';
import { signOut } from '@/app/(login)/actions';
import { mutate } from 'swr';
import { ThemeToggle } from '@/components/theme-toggle';
import { Card, CardContent } from '@/components/ui/card';
import type { League } from '@/lib/db/schema';

export default function DashboardLayout({
  children,
  leagues
}: {
  children: React.ReactNode;
  leagues: League[];
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDraftsOpen, setIsDraftsOpen] = useState(false);

  const mainNavItems = [
    { href: '/players', icon: Database, label: 'Players DB' },
    { href: '/comparison', icon: GitCompare, label: 'Comparison Tool' }
  ];

  const secondaryNavItems = [
    { href: '/leagues', icon: Users, label: 'League Hub' },
    { href: '/players/favorites', icon: Star, label: 'My Players' }
  ];

  const bottomNavItems = [
    { href: '/learn', icon: BookOpen, label: 'Learn' },
    { href: '/support', icon: HelpCircle, label: 'Support' },
    { href: '/account', icon: Settings, label: 'Account' }
  ];

  const handleSignOut = useCallback(async () => {
    await signOut();
    mutate('/api/user');
    router.push('/');
  }, [router]);

  return (
    <div className="flex flex-col h-screen bg-muted p-4 gap-4">
      {/* Top Header */}
      <header className="h-16 bg-card rounded-lg shadow-sm border border-border flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-xl font-bold">
            DekeData
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search players..."
              className="pl-9 w-64"
            />
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden gap-4">
        {/* Desktop Sidebar - Fixed and scrollable */}
      <aside className="hidden md:flex md:flex-col w-64 bg-card rounded-lg shadow-sm border border-border">
        <nav className="flex-1 overflow-y-auto p-4">
          {/* Main Navigation */}
          {mainNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}

          {/* Draft Hubs Dropdown */}
          <div>
            <Button
              variant={pathname.startsWith('/drafts') ? 'secondary' : 'ghost'}
              className={`shadow-none my-1 w-full justify-start ${
                pathname.startsWith('/drafts') ? 'bg-gray-100 dark:bg-gray-800' : ''
              }`}
              onClick={() => setIsDraftsOpen(!isDraftsOpen)}
            >
              <Trophy className="h-4 w-4 mr-2" />
              Draft Hub
              <motion.div
                animate={{ rotate: isDraftsOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="ml-auto"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </Button>
            <AnimatePresence>
              {isDraftsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {leagues.filter(league => league.active && league.hubStatus !== 'inactive').map((league) => (
                    league.hubStatus === 'pending' ? (
                      <Button
                        key={league.value}
                        variant="ghost"
                        className="shadow-none my-1 w-full justify-start pl-8 opacity-50 cursor-not-allowed"
                        disabled
                      >
                        {league.label}
                        <span className="text-xs text-muted-foreground ml-auto">Coming Soon</span>
                      </Button>
                    ) : (
                      <Link key={league.value} href={`/drafts/${league.value}`}>
                        <Button
                          variant={pathname === `/drafts/${league.value}` ? 'secondary' : 'ghost'}
                          className={`shadow-none my-1 w-full justify-start pl-8 ${
                            pathname === `/drafts/${league.value}` ? 'bg-gray-100 dark:bg-gray-800' : ''
                          }`}
                        >
                          {league.label}
                        </Button>
                      </Link>
                    )
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary Navigation */}
          {secondaryNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}

          {/* Separator */}
          <div className="my-2 border-t border-border" />

          {/* Bottom Navigation */}
          {bottomNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4">
          <Card className="mb-2">
            <CardContent className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Free Plan</span>
              <Link href="/pricing" className="text-xs text-primary hover:underline font-medium">
                Upgrade
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Sign Out */}
        <div className="p-4 pt-0 border-t border-border">
          <Button
            variant="ghost"
            className="shadow-none w-full justify-start mt-2"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-medium">Navigation</span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4">
          {/* Main Navigation */}
          {mainNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}

          {/* Draft Hubs Dropdown */}
          <div>
            <Button
              variant={pathname.startsWith('/drafts') ? 'secondary' : 'ghost'}
              className={`shadow-none my-1 w-full justify-start ${
                pathname.startsWith('/drafts') ? 'bg-gray-100 dark:bg-gray-800' : ''
              }`}
              onClick={() => setIsDraftsOpen(!isDraftsOpen)}
            >
              <Trophy className="h-4 w-4 mr-2" />
              Draft Hub
              <motion.div
                animate={{ rotate: isDraftsOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="ml-auto"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.div>
            </Button>
            <AnimatePresence>
              {isDraftsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  {leagues.filter(league => league.active && league.hubStatus !== 'inactive').map((league) => (
                    league.hubStatus === 'pending' ? (
                      <Button
                        key={league.value}
                        variant="ghost"
                        className="shadow-none my-1 w-full justify-start pl-8 opacity-50 cursor-not-allowed"
                        disabled
                      >
                        {league.label}
                        <span className="text-xs text-muted-foreground ml-auto">Coming Soon</span>
                      </Button>
                    ) : (
                      <Link key={league.value} href={`/drafts/${league.value}`}>
                        <Button
                          variant={pathname === `/drafts/${league.value}` ? 'secondary' : 'ghost'}
                          className={`shadow-none my-1 w-full justify-start pl-8 ${
                            pathname === `/drafts/${league.value}` ? 'bg-gray-100 dark:bg-gray-800' : ''
                          }`}
                          onClick={() => setIsSidebarOpen(false)}
                        >
                          {league.label}
                        </Button>
                      </Link>
                    )
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary Navigation */}
          {secondaryNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}

          {/* Separator */}
          <div className="my-2 border-t border-border" />

          {/* Bottom Navigation */}
          {bottomNavItems.map((item) => (
            <Link key={item.href} href={item.href} passHref>
              <Button
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={`shadow-none my-1 w-full justify-start ${
                  pathname === item.href ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="h-4 w-4 mr-2" />
                {item.label}
              </Button>
            </Link>
          ))}
        </nav>

        <div className="p-4">
          <Card className="mb-2">
            <CardContent className="p-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Free Plan</span>
              <Link href="/pricing" className="text-xs text-primary hover:underline font-medium" onClick={() => setIsSidebarOpen(false)}>
                Upgrade
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Sign Out */}
        <div className="p-4 pt-0 border-t border-border">
          <Button
            variant="ghost"
            className="shadow-none w-full justify-start mt-2"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between bg-card rounded-lg shadow-sm border border-border p-4 mb-4">
          <Button
            variant="ghost"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle sidebar</span>
          </Button>
        </div>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto bg-card rounded-lg shadow-sm border border-border p-6">{children}</main>
      </div>
      </div>
    </div>
  );
}
