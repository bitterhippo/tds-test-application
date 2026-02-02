interface Rates {
  [currencyCode: string]: number;
}

export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  base: string,
  rates: Rates,
): number {
  if (fromCurrency === toCurrency) return amount;
  if (fromCurrency === base) return amount * rates[toCurrency];
  if (toCurrency === base) return amount / rates[fromCurrency];
  const amountInBase = amount / rates[fromCurrency];
  return amountInBase * rates[toCurrency];
}
