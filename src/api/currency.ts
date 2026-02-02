import type { Currency, LatestResponse } from "./types";

const API_KEY = import.meta.env.VITE_CURRENCY_BEACON_API_KEY;
const BASE_URL = "https://api.currencybeacon.com/v1";

export interface CurrencyApiResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: Currency[];
}

export async function fetchCurrencies(): Promise<CurrencyApiResponse> {
  const response = await fetch(`${BASE_URL}/currencies?api_key=${API_KEY}`);

  if (!response.ok) {
    throw new Error(
      `${response.status}: Failed to fetch currencies - ${response.statusText}`,
    );
  }

  return response.json();
}

export async function fetchLatest(
  base: string,
  symbols: string[],
): Promise<LatestResponse> {
  const symbolsParam = symbols.join(",");
  const url = `${BASE_URL}/latest?api_key=${API_KEY}&base=${base}&symbols=${symbolsParam}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `${response.status}: Failed to fetch latest currency rates - ${response.statusText}`,
    );
  }

  const data: LatestResponse = await response.json();
  return data;
}
