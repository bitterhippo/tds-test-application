export interface Currency {
  id: number;
  name: string;
  short_code: string;
  code: string;
  precision: number;
  subunit: number;
  symbol: string;
  symbol_first: boolean;
  decimal_mark: string;
  thousands_separator: string;
}

export interface CurrencyOption {
  value: string;
  label: string;
  symbol: string;
  precision: number;
}

export interface LatestResponse {
  meta: {
    code: number;
    disclaimer: string;
  };
  response: {
    base: string;
    date: string;
    rates: Record<string, number>; // e.g., { EUR: 0.9184, GBP: 0.7842 }
  };
}
