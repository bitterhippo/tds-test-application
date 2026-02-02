import type { Currency } from "../api/types";

export interface CurrencyBeaconResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: Currency[];
}
