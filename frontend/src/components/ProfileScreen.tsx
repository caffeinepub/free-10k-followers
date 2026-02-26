import { useGetProfile } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Star, Zap, PartyPopper } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const GOAL = 15000;

interface ProfileScreenProps {
  username: string;
}

export default function ProfileScreen({ username }: ProfileScreenProps) {
  const { data: profile, isLoading, error } = useGetProfile(username);
  const navigate = useNavigate();

  const followers = profile ? Number(profile.followers) : 0;
  const tasksCompleted = profile ? Number(profile.tasksCompleted) : 0;
  const percentage = Math.min((followers / GOAL) * 100, 100);
  const isGoalReached = followers >= GOAL;

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-4">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full rounded-2xl" />
        <Skeleton className="h-32 w-full rounded-2xl" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 text-center">
        <p className="text-destructive">Could not load profile. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-5 animate-fade-in">
      {/* Celebration Banner */}
      {isGoalReached && (
        <div className="rounded-2xl p-5 text-center bg-gradient-brand animate-celebrate">
          <PartyPopper className="w-10 h-10 mx-auto mb-2 text-background" />
          <h2 className="text-2xl font-display font-extrabold text-background">
            🎉 You reached 15K Instagram Followers!
          </h2>
          <p className="text-background/80 text-sm mt-1">
            Incredible achievement! You're an Instagram star!
          </p>
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-card border border-border rounded-2xl p-6 card-glow">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-background font-bold text-lg">
                {username[0].toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-display font-bold">@{username}</h1>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <SiInstagram className="w-3 h-3" />
                  {tasksCompleted} tasks completed
                </p>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-display font-extrabold text-gradient">
              {followers.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
              <Users className="w-3 h-3" />
              Instagram followers
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground font-medium flex items-center gap-1">
              <SiInstagram className="w-3 h-3" />
              Progress to 15K
            </span>
            <span className="font-bold text-teal">{percentage.toFixed(1)}%</span>
          </div>
          <div className="h-4 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full progress-bar-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0</span>
            <span className="font-medium text-foreground">
              {isGoalReached ? '🎉 Goal reached!' : `${(GOAL - followers).toLocaleString()} to go`}
            </span>
            <span>15K</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: 'IG Followers',
            value: followers.toLocaleString(),
            icon: Users,
            color: 'text-teal',
            bg: 'bg-teal/10',
          },
          {
            label: 'Tasks Done',
            value: tasksCompleted.toString(),
            icon: Star,
            color: 'text-coral',
            bg: 'bg-coral/10',
          },
          {
            label: 'Progress',
            value: `${percentage.toFixed(0)}%`,
            icon: Zap,
            color: 'text-teal',
            bg: 'bg-teal/10',
          },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-4 text-center card-glow">
            <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center mx-auto mb-2`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div className="text-xl font-display font-bold">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      {!isGoalReached && (
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base">Earn more Instagram followers!</h3>
            <p className="text-sm text-muted-foreground">Complete tasks to grow your Instagram account.</p>
          </div>
          <Button
            onClick={() => navigate({ to: '/tasks' })}
            className="bg-gradient-brand text-background font-semibold rounded-xl border-0 btn-glow shrink-0"
          >
            <Zap className="w-4 h-4 mr-1.5" />
            Do Tasks
          </Button>
        </div>
      )}
    </div>
  );
}
