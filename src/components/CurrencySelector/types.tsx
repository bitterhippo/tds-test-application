import type { CurrencyOption } from "../../api/types";

export interface CurrencySelectorProps {
  onChange: (value: string) => void;
  selectedValue: string;
  currencyData: CurrencyOption[];
}
