import { Crown } from 'lucide-react';

interface LeaderboardRowProps {
  rank: number;
  username: string;
  followers: number;
  isCurrentUser: boolean;
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shrink-0">
        <Crown className="w-4 h-4 text-background" />
      </div>
    );
  }
  if (rank === 2) {
    return (
      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
        <span className="text-sm font-bold rank-silver">#2</span>
      </div>
    );
  }
  if (rank === 3) {
    return (
      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
        <span className="text-sm font-bold rank-bronze">#3</span>
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center shrink-0">
      <span className="text-xs font-bold text-muted-foreground">#{rank}</span>
    </div>
  );
}

export default function LeaderboardRow({ rank, username, followers, isCurrentUser }: LeaderboardRowProps) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3.5 transition-colors ${
        isCurrentUser
          ? 'bg-teal/10 border-l-2 border-teal'
          : 'hover:bg-secondary/50'
      }`}
    >
      <RankBadge rank={rank} />

      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
          isCurrentUser
            ? 'bg-gradient-brand text-background'
            : 'bg-secondary text-muted-foreground'
        }`}
      >
        {username[0].toUpperCase()}
      </div>

      {/* Username */}
      <div className="flex-1 min-w-0">
        <span className={`font-semibold text-sm truncate block ${isCurrentUser ? 'text-teal' : ''}`}>
          @{username}
          {isCurrentUser && (
            <span className="ml-2 text-xs bg-teal/20 text-teal px-1.5 py-0.5 rounded-full font-medium">
              You
            </span>
          )}
        </span>
      </div>

      {/* Followers */}
      <div className="text-right shrink-0">
        <span className={`font-bold text-sm ${isCurrentUser ? 'text-gradient' : 'text-foreground'}`}>
          {followers.toLocaleString()}
        </span>
        <span className="text-xs text-muted-foreground ml-1">followers</span>
      </div>
    </div>
  );
}
