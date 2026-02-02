import "./App.css";
import { useState, useCallback } from "react";
import { CurrencyInput, CurrencySelector } from "./components";
import { useCurrencies } from "./hooks/useCurrency";
import { useLatestRates } from "./hooks/useRates";
import { convertCurrency } from "./helpers";

function App() {
  const [toState, updateToState] = useState<number | undefined>();
  const [fromState, updateFromState] = useState<number | undefined>();

  const [toSelectorState, updateToSelectorState] = useState<string>("USD");
  const [fromSelectorState, updateFromSelectorState] = useState<string>("USD");

  const [convertedValue, setConvertedValue] = useState<number | undefined>();

  const { data: currencyOptions, isLoading, error } = useCurrencies();

  const {
    data: latestRates,
    //TODO: implement error handling and loading screens
    // isLoading: ratesLoading,
    // error: ratesError,
  } = useLatestRates(
    fromSelectorState || "USD",
    toSelectorState ? [toSelectorState] : [],
  );

  const handleConvert = useCallback(() => {
    if (!latestRates || !fromSelectorState || !toSelectorState) return;

    const rates = latestRates.response.rates;
    const base = latestRates.response.base;

    const result = convertCurrency(
      fromState,
      fromSelectorState,
      toSelectorState,
      base,
      rates,
    );

    setConvertedValue(result);
  }, [latestRates, fromState, fromSelectorState, toSelectorState]);

  /*TODO: remove this */
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Something went wrong</div>;

  return (
    <div className="AppContainer">
      <div>
        X currency {toSelectorState} = Y currency {fromSelectorState}
      </div>
      <div className="InputWrapper">
        <CurrencyInput value={convertedValue} onValueChange={updateToState} />
        <CurrencySelector
          selectedValue={toSelectorState}
          onChange={updateToSelectorState}
          currencyData={currencyOptions || []}
        />
      </div>
      <div className="InputWrapper">
        <CurrencyInput value={fromState} onValueChange={updateFromState} />
        <CurrencySelector
          selectedValue={fromSelectorState}
          onChange={updateFromSelectorState}
          currencyData={currencyOptions || []}
        />
      </div>
      <button className="ConvertButton" onClick={handleConvert}>
        Convert
      </button>

      {convertedValue !== null && (
        <div className="ConvertedOutput">
          {fromState} {fromSelectorState} = {convertedValue} {toSelectorState}
        </div>
      )}
    </div>
  );
}

export default App;
