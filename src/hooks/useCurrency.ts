import { useQuery } from "@tanstack/react-query";
import { fetchCurrencies } from "../api/currency";
import type { CurrencyBeaconResponse } from "./types";
import type { CurrencyOption } from "../api/types";

export function useCurrencies() {
  return useQuery<CurrencyBeaconResponse, Error, CurrencyOption[]>({
    queryKey: ["currencies"],
    queryFn: fetchCurrencies,
    select: (data) =>
      data.response.map((i) => ({
        value: i.short_code,
        label: `${i.name} (${i.short_code})`,
        symbol: i.symbol,
        precision: i.precision,
      })),
    staleTime: Infinity,
  });
}
