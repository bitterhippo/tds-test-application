export interface CurrencyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: number | undefined;
  onValueChange: (value: number) => void;
}
