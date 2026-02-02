import type { CurrencyInputProps } from "./types";
export const CurrencyInput = ({
  value,
  onValueChange,
  ...props
}: CurrencyInputProps) => {
  return (
    <input
      type="number"
      value={value ?? ""}
      {...props}
      onChange={(e) => onValueChange(Number(e.target.value))}
    ></input>
  );
};
