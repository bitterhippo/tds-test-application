import type { Currency } from "./types";

export function isCurrency(obj: any): obj is Currency {
  return (
    obj &&
    typeof obj.short_code === "string" &&
    typeof obj.name === "string" &&
    typeof obj.symbol === "string" &&
    typeof obj.precision === "number"
  );
}
