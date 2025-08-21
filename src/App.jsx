import { useState } from 'react';
import { InputBox } from './Components/Index';
import useCurrencyinfo from './hooks/Usecurrencyinfo';

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState('usd');
  const [to, setTo] = useState('inr');
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyinfo(from);
  const options = currencyInfo ? Object.keys(currencyInfo) : [];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
  };

  const convert = () => {
    if (!currencyInfo || !currencyInfo[to]) return;
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2));
  };

  return (
    <div
      className="w-full h-screen bg-no-repeat bg-cover flex justify-center items-center"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/1519088/pexels-photo-1519088.jpeg')`,
      }}
    >
      <div className="w-[90%] max-w-xl border-2 border-white backdrop-blur-lg bg-white/30 p-6 rounded-2xl shadow-2xl"><h1></h1>
        <div className="w-60 h-16 mx-auto  rounded-lg p-5 bg-white mb-6 shadow-md text-lg text-blue-500 border-4 border-blue-950 flex justify-center items-center">
          <p>Crrency Convertor</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            convert();
          }}
          className="space-y-6"
        >
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={setFrom}
            selectCurrency={from}
            onAmountChange={setAmount}
            className="bg-white rounded-xl shadow-md p-4"
          />

          <div className="flex justify-center">
            <button
              type="button"
              onClick={swap}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 py-2 rounded-full shadow-lg transition"
            >
              Swap
            </button>
          </div>

          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={options}
            onCurrencyChange={setTo}
            selectCurrency={to}
            amountDisable
            className="bg-white rounded-xl shadow-md p-4"
          />

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition"
          >
            Convert {from.toUpperCase()} → {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
