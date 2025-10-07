import { useState } from 'react';
import SpotlightCard from './Components/spotlight';

function App() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(null);

  const handleButtonClick = (value) => {
    if (value === '=') {
      try {
        setResult(eval(expression));
      } catch {
        setResult('Error');
      }
    } else if (value === 'DEL') {
      setExpression(expression.slice(0, -1));
      setResult(null);
    } else {
      setExpression(expression + value);
      setResult(null);
    }
  };

  const buttonStyle =
    'rounded-xl text-lg font-semibold py-4 transition-transform hover:scale-105 active:scale-95 shadow';

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center px-4">
      <SpotlightCard
        className="w-[360px] sm:w-[400px] p-6 bg-white border border-gray-300 rounded-2xl shadow-xl"
        spotlightColor="rgba(0, 0, 0, 0.05)"
      >
        {/* Display Area */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl text-right space-y-2 shadow-inner border border-gray-200 min-h-[100px]">
          <div className="text-xl sm:text-2xl text-gray-700 font-mono break-words">{expression || '0'}</div>
          <div className="text-4xl sm:text-5xl font-bold text-green-600">{result !== null ? result : ''}</div>
        </div>

        {/* Operators Row */}
        <div className="grid grid-cols-5 gap-2 mb-4">
          <button onClick={() => handleButtonClick('/')} className={`bg-blue-100 text-blue-700 ${buttonStyle}`}>/</button>
          <button onClick={() => handleButtonClick('*')} className={`bg-blue-100 text-blue-700 ${buttonStyle}`}>*</button>
          <button onClick={() => handleButtonClick('+')} className={`bg-blue-100 text-blue-700 ${buttonStyle}`}>+</button>
          <button onClick={() => handleButtonClick('-')} className={`bg-blue-100 text-blue-700 ${buttonStyle}`}>-</button>
          <button onClick={() => handleButtonClick('DEL')} className={`bg-red-100 text-red-700 ${buttonStyle}`}>DEL</button>
        </div>

        {/* Number Buttons */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleButtonClick(num.toString())}
              className={`bg-gray-200 text-gray-800 hover:bg-gray-300 ${buttonStyle}`}
            >
              {num}
            </button>
          ))}
          <button onClick={() => handleButtonClick('0')} className={`bg-gray-200 text-gray-800 hover:bg-gray-300 ${buttonStyle}`}>0</button>
          <button onClick={() => handleButtonClick('.')} className={`bg-gray-200 text-gray-800 hover:bg-gray-300 ${buttonStyle}`}>.</button>
          <button onClick={() => handleButtonClick('=')} className={`bg-green-100 text-green-700 ${buttonStyle}`}> = </button>
        </div>
      </SpotlightCard>
    </div>
  );
}

export default App;
