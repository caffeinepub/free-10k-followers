import { useGetLeaderboard } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeaderboardRow from './LeaderboardRow';

interface LeaderboardScreenProps {
  currentUsername: string;
}

export default function LeaderboardScreen({ currentUsername }: LeaderboardScreenProps) {
  const { data: leaderboard, isLoading, refetch, isFetching } = useGetLeaderboard();

  const top20 = leaderboard?.slice(0, 20) ?? [];
  const currentUserRank = leaderboard?.findIndex((u) => u.username === currentUsername) ?? -1;
  const currentUserEntry = leaderboard?.find((u) => u.username === currentUsername);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
              <Trophy className="w-5 h-5 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-extrabold">Leaderboard</h1>
              <p className="text-muted-foreground text-sm">Top followers ranked</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            className="text-muted-foreground hover:text-teal"
          >
            <RefreshCw className={`w-4 h-4 ${isFetching ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Current user rank */}
        {currentUserEntry && currentUserRank >= 0 && (
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Your rank</span>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-teal">#{currentUserRank + 1}</span>
              <span className="text-sm font-semibold">@{currentUsername}</span>
              <span className="text-sm font-bold text-gradient">
                {Number(currentUserEntry.followers).toLocaleString()} followers
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Leaderboard List */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : top20.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            <Trophy className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No users yet</p>
            <p className="text-sm">Be the first to register and earn followers!</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {top20.map((user, index) => (
              <LeaderboardRow
                key={user.username}
                rank={index + 1}
                username={user.username}
                followers={Number(user.followers)}
                isCurrentUser={user.username === currentUsername}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
