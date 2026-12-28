import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { recifeDateOnly } from "@/lib/utils";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});


describe("booking date timezone", () => {
  it("uses the Recife calendar date before UTC midnight", () => {
    const date = recifeDateOnly(new Date("2026-12-21T01:30:00.000Z"));
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
    expect(date.getDate()).toBe(20);
  });

  it("advances to the next Recife day after local midnight", () => {
    const date = recifeDateOnly(new Date("2026-12-21T03:30:00.000Z"));
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
    expect(date.getDate()).toBe(21);
  });
});
