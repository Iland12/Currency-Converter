import { useEffect, useState } from "react";
import CurrencySelection from "./CurrencySelection";

const ConverterForm = () => {
  const [amount, setAmount] = useState(100);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Swap the values of fromCurrency and toCurrency
  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  // Function to fetch the exchange rate and update the result
  const getExchangeRate = async () => {
    const API_KEY = "f76f7edf48c0c48db3e046fb"; // Replace with your real API key
    const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${fromCurrency}/${toCurrency}`;

    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Something went wrong!");

      const data = await response.json();
      const rate = (data.conversion_rate * amount).toFixed(2);
      setResult(`${amount} ${fromCurrency} = ${rate} ${toCurrency}`);
    } catch (error) {
      setResult("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form submission
  const handleFormSubmit = (e) => {
    e.preventDefault();
    getExchangeRate();
  };

  // Fetch exchange rate on initial render
  useEffect(() => {
    getExchangeRate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <form className="converter-form" onSubmit={handleFormSubmit}>
      <div className="formGroup">
        <label id="enterAmount" className="formLabel">
          Enter Amount
        </label>
        <input
          type="number"
          className="formInput"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="formGroup">
        <div className="formSelection">
          <div className="from">
            <label className="formLabel">From</label>
            <CurrencySelection
              selectedCurrency={fromCurrency}
              handleCurrency={(e) => setFromCurrency(e.target.value)}
            />
          </div>

          <div className="swapIcon" onClick={handleSwapCurrencies}>
            <span className="material-symbols-outlined">swap_horiz</span>
          </div>

          <div className="to">
            <label className="formLabel">To</label>
            <CurrencySelection
              selectedCurrency={toCurrency}
              handleCurrency={(e) => setToCurrency(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn">
          Get Exchange Rate
        </button>

        <p className="converterResult">
          {isLoading ? "Getting exchange rate..." : result}
        </p>
      </div>
    </form>
  );
};

export default ConverterForm;
