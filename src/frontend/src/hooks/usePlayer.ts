import { type Backend, createActor } from "@/backend";
import type { RankedPlayer } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// Import seed data from useTopScorers to avoid duplication
import { useTopScorers } from "@/hooks/useTopScorers";

export function usePlayer(id: string) {
  const { actor, isFetching } = useActor<Backend>(createActor);
  const { data: scorers, isLoading: scorersLoading } = useTopScorers();

  return useQuery<RankedPlayer | null>({
    queryKey: ["player", id],
    queryFn: async () => {
      if (!actor) {
        return scorers?.find((p) => p.player.id === id) ?? null;
      }
      try {
        const result = await (
          actor as unknown as {
            getPlayer: (id: string) => Promise<RankedPlayer>;
          }
        ).getPlayer(id);
        return result ?? scorers?.find((p) => p.player.id === id) ?? null;
      } catch {
        return scorers?.find((p) => p.player.id === id) ?? null;
      }
    },
    // Only run after scorers have finished loading so we don't flash "not found"
    enabled: !isFetching && !!id && !scorersLoading && scorers !== undefined,
    staleTime: 60_000,
    placeholderData: null,
  });
}
