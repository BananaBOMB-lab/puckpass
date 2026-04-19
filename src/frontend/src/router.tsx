import { Layout } from "@/components/Layout";
import { LeaderboardPage } from "@/pages/LeaderboardPage";
import { PlayerPage } from "@/pages/PlayerPage";
import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

export interface LeaderboardSearch {
  sort?: string;
  sortDir?: string;
  team?: string;
  position?: string;
  search?: string;
}

const rootRoute = createRootRoute({
  component: Layout,
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LeaderboardPage,
  validateSearch: (search: Record<string, unknown>): LeaderboardSearch => ({
    sort: typeof search.sort === "string" ? search.sort : undefined,
    sortDir: typeof search.sortDir === "string" ? search.sortDir : undefined,
    team: typeof search.team === "string" ? search.team : undefined,
    position: typeof search.position === "string" ? search.position : undefined,
    search: typeof search.search === "string" ? search.search : undefined,
  }),
});

const playerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/player/$id",
  component: PlayerPage,
});

const routeTree = rootRoute.addChildren([leaderboardRoute, playerRoute]);

export const router = createRouter({ routeTree });

export { leaderboardRoute };

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
