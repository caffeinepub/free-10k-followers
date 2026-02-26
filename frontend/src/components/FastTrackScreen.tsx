import { useState } from 'react';
import { Zap, CheckCircle2, Loader2, Instagram } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  useGetFastTrackTasks,
  useGetFastTrackGoal,
  useGetProfile,
  useCompleteFastTrackTask,
} from '../hooks/useQueries';

interface FastTrackScreenProps {
  username: string;
}

const TASK_ICONS = ['🎯', '🎬', '🤝'];
const TASK_COLORS = [
  'from-teal/20 to-teal/5 border-teal/30',
  'from-coral/20 to-coral/5 border-coral/30',
  'from-teal/20 to-coral/10 border-teal/20',
];
const BUTTON_COLORS = [
  'bg-teal hover:bg-teal/90 text-background',
  'bg-coral hover:bg-coral/90 text-background',
  'bg-gradient-brand text-background',
];

export default function FastTrackScreen({ username }: FastTrackScreenProps) {
  const { data: tasks, isLoading: tasksLoading } = useGetFastTrackTasks();
  const { data: goal } = useGetFastTrackGoal();
  const { data: profile, isLoading: profileLoading } = useGetProfile(username);
  const completeFastTrackTask = useCompleteFastTrackTask();

  // Track which tasks have been claimed this session (since backend doesn't track per-task completion)
  const [claimedTasks, setClaimedTasks] = useState<Set<number>>(new Set());
  const [pendingTask, setPendingTask] = useState<number | null>(null);

  const followers = profile ? Number(profile.followers) : 0;
  const goalNum = goal ? Number(goal) : 5000;
  const progressPct = Math.min(100, Math.round((followers / goalNum) * 100));

  const handleClaim = async (taskIndex: number) => {
    if (claimedTasks.has(taskIndex)) return;
    setPendingTask(taskIndex);
    try {
      await completeFastTrackTask.mutateAsync({ username, taskIndex });
      setClaimedTasks((prev) => new Set(prev).add(taskIndex));
    } catch {
      // error handled silently
    } finally {
      setPendingTask(null);
    }
  };

  const isLoading = tasksLoading || profileLoading;

  return (
    <div className="min-h-screen px-4 py-10 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/3 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 185), transparent)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, oklch(0.72 0.22 350), transparent)' }}
        />
      </div>

      <div className="max-w-2xl mx-auto relative z-10 animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal/10 border border-teal/30 text-teal text-sm font-semibold mb-4">
            <Zap className="w-4 h-4" />
            5K Fast Track
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-gradient mb-3">
            Grow Your Instagram Fast
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto flex items-center justify-center gap-1.5">
            <SiInstagram className="w-4 h-4 text-coral shrink-0" />
            Complete accelerated tasks to reach <strong className="text-foreground">5,000 Instagram followers</strong> fast!
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <SiInstagram className="w-5 h-5 text-coral" />
              <span className="font-display font-bold text-base">Instagram Followers</span>
            </div>
            <Badge
              variant="outline"
              className="border-teal/40 text-teal font-semibold text-sm px-3"
            >
              {progressPct}%
            </Badge>
          </div>

          <Progress
            value={progressPct}
            className="h-3 rounded-full mb-3 bg-secondary"
          />

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              <span className="text-foreground font-bold">{followers.toLocaleString()}</span> followers
            </span>
            <span className="text-muted-foreground">
              Goal:{' '}
              <span className="text-teal font-bold">{goalNum.toLocaleString()}</span>
            </span>
          </div>

          {progressPct >= 100 && (
            <div className="mt-4 flex items-center gap-2 p-3 rounded-xl bg-teal/10 border border-teal/30 text-teal text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              🎉 You've reached 5K Instagram followers! Amazing growth!
            </div>
          )}
        </div>

        {/* Tasks */}
        <div className="mb-6">
          <h2 className="text-lg font-display font-bold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-teal" />
            Fast Track Tasks
          </h2>

          {isLoading ? (
            <div className="flex flex-col gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl bg-card border border-border animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {(tasks ?? []).map((task, index) => {
                const isClaimed = claimedTasks.has(index);
                const isPending = pendingTask === index;
                const reward = Number(task.followersReward);

                return (
                  <div
                    key={index}
                    className={`relative rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 ${
                      TASK_COLORS[index % TASK_COLORS.length]
                    } ${isClaimed ? 'opacity-60' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <span className="text-2xl shrink-0 mt-0.5">
                          {TASK_ICONS[index % TASK_ICONS.length]}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base leading-tight mb-1">
                            {task.name}
                          </h3>
                          <p className="text-muted-foreground text-xs leading-relaxed">
                            {getTaskDescription(task.name)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/60 border border-border text-xs font-bold">
                          <SiInstagram className="w-3 h-3 text-coral" />
                          <span className="text-teal">+{reward.toLocaleString()}</span>
                        </div>

                        {isClaimed ? (
                          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal/10 border border-teal/30 text-teal text-xs font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Claimed
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleClaim(index)}
                            disabled={isPending || completeFastTrackTask.isPending}
                            className={`rounded-xl text-xs font-semibold border-0 btn-glow ${
                              BUTTON_COLORS[index % BUTTON_COLORS.length]
                            }`}
                          >
                            {isPending ? (
                              <span className="flex items-center gap-1.5">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Claiming...
                              </span>
                            ) : (
                              <span className="flex items-center gap-1.5">
                                <Zap className="w-3.5 h-3.5" />
                                Claim
                              </span>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Info note */}
        <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
          <SiInstagram className="w-3.5 h-3.5" />
          Fast Track tasks give bigger rewards to help you hit 5K Instagram followers quickly!
        </p>
      </div>
    </div>
  );
}

function getTaskDescription(taskName: string): string {
  const descriptions: Record<string, string> = {
    'Host a contest': 'Run an Instagram giveaway or contest to attract a flood of new followers fast.',
    'Create a viral video': 'Post a Reel or short video designed to go viral and explode your Instagram reach.',
    'Engage in influencer collaboration': 'Partner with an Instagram influencer for a shoutout or collab post to grow fast.',
  };
  return descriptions[taskName] ?? 'Complete this task to earn Instagram followers and grow your account fast.';
}
