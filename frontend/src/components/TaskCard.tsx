import { LucideIcon, CheckCircle2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TaskCardProps {
  title: string;
  description: string;
  reward: number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  completed: boolean;
  loading: boolean;
  onClaim: () => void;
}

export default function TaskCard({
  title,
  description,
  reward,
  icon: Icon,
  iconColor,
  iconBg,
  completed,
  loading,
  onClaim,
}: TaskCardProps) {
  return (
    <div
      className={`bg-card border rounded-2xl p-5 transition-all duration-300 ${
        completed
          ? 'border-teal/40 bg-teal/5'
          : 'border-border card-glow'
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="font-semibold text-base truncate">{title}</h3>
            {completed && (
              <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-1">{description}</p>
          <div className="flex items-center gap-1 mt-1.5">
            <Zap className="w-3.5 h-3.5 text-teal" />
            <span className="text-sm font-bold text-teal">+{reward} followers</span>
          </div>
        </div>

        {/* Claim Button */}
        <div className="shrink-0">
          {completed ? (
            <div className="px-4 py-2 rounded-xl bg-teal/15 text-teal text-sm font-semibold">
              Claimed!
            </div>
          ) : (
            <Button
              onClick={onClaim}
              disabled={loading}
              size="sm"
              className="rounded-xl bg-gradient-brand text-background font-semibold border-0 btn-glow min-w-[80px]"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
              ) : (
                'Claim'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
