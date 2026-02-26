import { useState } from 'react';
import { useGetProfile, useCompleteTask } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Image, MessageCircle, Swords, CheckCircle2, Users, Tv2 } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';
import TaskCard from './TaskCard';

// Task definitions matching backend taskList order
const TASK_DEFINITIONS = [
  {
    index: 0,
    name: 'Share a photo on Instagram',
    description: 'Post a photo on your Instagram feed to inspire your followers and attract new ones.',
    reward: 10,
    icon: Image,
    color: 'text-teal',
    bg: 'bg-teal/10',
  },
  {
    index: 1,
    name: 'Comment on an Instagram post',
    description: 'Engage with the Instagram community by leaving a thoughtful comment on a post.',
    reward: 5,
    icon: MessageCircle,
    color: 'text-coral',
    bg: 'bg-coral/10',
  },
  {
    index: 2,
    name: 'Join an Instagram challenge',
    description: 'Participate in a trending Instagram challenge, post your Story, and get noticed.',
    reward: 20,
    icon: Swords,
    color: 'text-teal',
    bg: 'bg-teal/10',
  },
];

interface TasksScreenProps {
  username: string;
}

export default function TasksScreen({ username }: TasksScreenProps) {
  const { data: profile, isLoading } = useGetProfile(username);
  const completeTaskMutation = useCompleteTask();
  const [claimingIndex, setClaimingIndex] = useState<number | null>(null);
  const [justClaimed, setJustClaimed] = useState<number[]>([]);

  const followers = profile ? Number(profile.followers) : 0;

  const handleClaim = async (taskIndex: number) => {
    setClaimingIndex(taskIndex);
    try {
      await completeTaskMutation.mutateAsync({ username, taskIndex });
      setJustClaimed((prev) => [...prev, taskIndex]);
    } catch (err) {
      console.error('Failed to complete task:', err);
    } finally {
      setClaimingIndex(null);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-20 w-full rounded-2xl" />
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-28 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-extrabold flex items-center gap-2">
              <SiInstagram className="w-6 h-6 text-coral" />
              Grow on Instagram
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Complete Instagram tasks to grow your follower count
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-display font-bold text-gradient">
              {followers.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
              <Users className="w-3 h-3" />
              IG followers
            </div>
          </div>
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {TASK_DEFINITIONS.map((task) => {
          const isClaimed = justClaimed.includes(task.index);
          const isClaiming = claimingIndex === task.index;

          return (
            <TaskCard
              key={task.index}
              title={task.name}
              description={task.description}
              reward={task.reward}
              icon={task.icon}
              iconColor={task.color}
              iconBg={task.bg}
              completed={isClaimed}
              loading={isClaiming}
              onClaim={() => handleClaim(task.index)}
            />
          );
        })}
      </div>

      {/* Info note */}
      <div className="rounded-xl border border-border bg-card p-4 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">
          Tasks can be completed multiple times to keep earning Instagram followers. Keep grinding to reach 15K!
        </p>
      </div>
    </div>
  );
}
