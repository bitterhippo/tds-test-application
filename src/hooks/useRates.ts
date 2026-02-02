import { useQuery } from "@tanstack/react-query";
import { fetchLatest } from "../api/currency";
import type { LatestResponse } from "../api/types";

export function useLatestRates(base: string, symbols: string[]) {
  return useQuery<LatestResponse, Error>({
    queryKey: ["latestRates", base, symbols],
    queryFn: () => fetchLatest(base, symbols),
    staleTime: 60_000,
  });
}
