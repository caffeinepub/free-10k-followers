import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile } from '../backend';

export function useGetProfile(username: string | null) {
  const { actor, isFetching } = useActor();

  return useQuery<UserProfile | null>({
    queryKey: ['profile', username],
    queryFn: async () => {
      if (!actor || !username) return null;
      try {
        return await actor.getProfile(username);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!username,
    refetchInterval: false,
  });
}

export function useGetLeaderboard() {
  const { actor, isFetching } = useActor();

  return useQuery<UserProfile[]>({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getLeaderboard();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegister() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (username: string) => {
      if (!actor) throw new Error('Actor not ready');
      await actor.register(username);
    },
    onSuccess: (_data, username) => {
      queryClient.invalidateQueries({ queryKey: ['profile', username] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    },
  });
}

export function useCompleteTask() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ username, taskIndex }: { username: string; taskIndex: number }) => {
      if (!actor) throw new Error('Actor not ready');
      await actor.completeTask(username, BigInt(taskIndex));
    },
    onSuccess: (_data, { username }) => {
      queryClient.invalidateQueries({ queryKey: ['profile', username] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    },
  });
}
