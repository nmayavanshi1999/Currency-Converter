import { useEffect, useState } from 'react'
import './App.css'
import currencyInstance from "./Services/Axios.js"
import currencyNames from './Services/currencyNames.js'

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [options, setOptions] = useState([]);
  const [rates, setRates] = useState({});
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const result = await currencyInstance.get(`/${from}`);
        setRates(result.data.rates);
        setOptions(Object.keys(result.data.rates));
      } catch (error) {
        console.log(error);
        alert("Live rates nahi mil paye. Apna internet check karo!");
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, [from]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(null);
  };

  const handleConvert = (e) => {
    e.preventDefault();
    if (rates[to]) {
      const finalResult = amount * rates[to];
      setConvertedAmount(finalResult.toFixed(2));
    }
  };

  return (
    <div className="converter-container">

      <div className="app-header">
        <div className="app-icon">💸</div>
        <div>
          <h1 className="app-title">Currency Converter</h1>
          <p className="app-subtitle">Live exchange rates</p>
        </div>
      </div>

      <form onSubmit={handleConvert} className="converter-form">

        <label className="input-label">Amount</label>
        <input
          type="number"
          className="amount-input"
          placeholder="Enter Amount"
          value={amount}
          min="0"
          onChange={(e) => setAmount(e.target.value)}
        />

        {loading && (
          <div className="loading-row">
            <div className="dot-spin"></div>
            <span>Fetching live rates…</span>
          </div>
        )}

        <div className="dropdown-row">
          <div className="select-wrapper">
            <label className="input-label">From</label>
            <select
              className="currency-select"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              {options.map((currency) => (
                <option key={currency} value={currency}>
                  {currencyNames[currency]
                    ? `${currencyNames[currency]} (${currency})`
                    : currency}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="swap-btn"
            onClick={handleSwap}
            title="Swap currencies"
            aria-label="Swap currencies"
          >
            ⇄
          </button>

          <div className="select-wrapper">
            <label className="input-label">To</label>
            <select
              className="currency-select"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              {options.map((currency) => (
                <option key={currency} value={currency}>
                  {currencyNames[currency]
                    ? `${currencyNames[currency]} (${currency})`
                    : currency}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={loading || options.length === 0}
        >
          {loading ? "Loading…" : "Convert"}
        </button>

        {convertedAmount !== null && (
          <div className="result-container">
            <p className="result-heading">{amount} {from} =</p>
            <p className="result-text">{convertedAmount} {to}</p>
          </div>
        )}

        {convertedAmount !== null && (
          <p className="rate-info">Rate: 1 {from} = {rates[to]?.toFixed(4)} {to}</p>
        )}

      </form>
    </div>
  );
}

export default App;