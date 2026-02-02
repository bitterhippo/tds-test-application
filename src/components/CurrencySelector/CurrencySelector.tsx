import type { CurrencySelectorProps } from "./types";

export const CurrencySelector = ({
  currencyData,
  onChange,
  selectedValue,
}: CurrencySelectorProps) => {
  return (
    <select
      value={selectedValue || ""}
      onChange={(e) => onChange(e.target.value)}
    >
      {currencyData?.map((currency) => (
        <option key={currency.value} value={currency.value}>
          {currency.label}
        </option>
      ))}
    </select>
  );
};
