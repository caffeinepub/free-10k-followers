import { useNavigate } from '@tanstack/react-router';
import { User, CheckSquare, Trophy, LogOut } from 'lucide-react';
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
            src="/assets/generated/app-logo.dim_256x256.png"
            alt="10K Followers"
            className="w-8 h-8 rounded-lg"
          />
          <span className="font-display font-bold text-lg text-gradient hidden sm:block">
            10K Followers
          </span>
        </button>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = currentPath === path;
            return (
              <button
                key={path}
                onClick={() => navigate({ to: path })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-teal/15 text-teal'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:block">{label}</span>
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
