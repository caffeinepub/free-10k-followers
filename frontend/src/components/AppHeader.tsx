import { useNavigate } from '@tanstack/react-router';
import { User, CheckSquare, Trophy, LogOut, Zap } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { Button } from '@/components/ui/button';

interface AppHeaderProps {
  username: string;
  onLogout: () => void;
  currentPath: string;
}

const navItems = [
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/tasks', label: 'Tasks', icon: CheckSquare },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { path: '/fast-track', label: '5K Fast', icon: Zap },
];

export default function AppHeader({ username, onLogout, currentPath }: AppHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo + Brand */}
        <button
          onClick={() => navigate({ to: '/profile' })}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src="/assets/generated/app-logo-15k.dim_256x256.png"
            alt="Free 15K Instagram Followers"
            className="w-8 h-8 rounded-lg"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/assets/generated/app-logo.dim_256x256.png';
            }}
          />
          <div className="hidden sm:flex flex-col items-start leading-tight">
            <span className="font-display font-bold text-base text-gradient leading-none">
              Free 15K Followers
            </span>
            <span className="text-[10px] flex items-center gap-1">
              <SiInstagram className="w-2.5 h-2.5 text-coral" />
              <span className="text-muted-foreground">Instagram Growth</span>
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-teal/15 border border-teal/30 text-teal font-bold text-[9px] flex items-center gap-0.5">
                <Zap className="w-2 h-2" />
                5K Fast Track
              </span>
            </span>
          </div>
        </button>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = currentPath === path;
            const isFastTrack = path === '/fast-track';
            return (
              <button
                key={path}
                onClick={() => navigate({ to: path })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? isFastTrack
                      ? 'bg-coral/15 text-coral'
                      : 'bg-teal/15 text-teal'
                    : isFastTrack
                    ? 'text-coral/70 hover:text-coral hover:bg-coral/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:block">{label}</span>
                {isFastTrack && !isActive && (
                  <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-muted-foreground hidden md:block">
            @{username}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onLogout}
            className="w-8 h-8 text-muted-foreground hover:text-destructive"
            title="Change user"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
