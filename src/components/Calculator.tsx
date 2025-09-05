import React, { useState } from 'react';

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForNewValue: boolean;
}

const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForNewValue: false,
  });

  const inputNumber = (num: string) => {
    if (state.waitingForNewValue) {
      setState({
        ...state,
        display: num,
        waitingForNewValue: false,
      });
    } else {
      setState({
        ...state,
        display: state.display === '0' ? num : state.display + num,
      });
    }
  };

  const inputDecimal = () => {
    if (state.waitingForNewValue) {
      setState({
        ...state,
        display: '0.',
        waitingForNewValue: false,
      });
    } else if (state.display.indexOf('.') === -1) {
      setState({
        ...state,
        display: state.display + '.',
      });
    }
  };

  const clear = () => {
    setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
    });
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState({
        ...state,
        previousValue: inputValue,
        operation: nextOperation,
        waitingForNewValue: true,
      });
    } else if (state.operation && !state.waitingForNewValue) {
      // Only perform calculation if we have entered a new value
      const currentValue = state.previousValue || 0;
      const newValue = calculate(currentValue, inputValue, state.operation);

      setState({
        display: String(newValue),
        previousValue: newValue,
        operation: nextOperation,
        waitingForNewValue: true,
      });
    } else {
      // If we're waiting for a new value, just replace the operation
      setState({
        ...state,
        operation: nextOperation,
        waitingForNewValue: true,
      });
    }
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    if (state.operation && state.previousValue !== null) {
      const inputValue = parseFloat(state.display);
      const newValue = calculate(state.previousValue, inputValue, state.operation);
      
      setState({
        display: String(newValue),
        previousValue: null,
        operation: null,
        waitingForNewValue: true,
      });
    }
  };

  const Button: React.FC<{
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
    'data-testid'?: string;
  }> = ({ onClick, className = '', children, 'data-testid': testId }) => (
    <button
      onClick={onClick}
      data-testid={testId}
      className={`h-16 text-xl font-semibold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="max-w-sm mx-auto mt-8 bg-gray-900 rounded-2xl shadow-2xl p-6">
      <div className="mb-4">
        <div 
          className="bg-gray-800 rounded-lg p-4 text-right text-white text-3xl font-mono min-h-[60px] flex items-center justify-end overflow-hidden"
          data-testid="display"
        >
          {state.display}
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <Button
          onClick={clear}
          className="col-span-2 bg-red-500 hover:bg-red-600 text-white"
          data-testid="clear"
        >
          Clear
        </Button>
        <Button
          onClick={() => performOperation('/')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
          data-testid="divide"
        >
          ÷
        </Button>
        <Button
          onClick={() => performOperation('*')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
          data-testid="multiply"
        >
          ×
        </Button>

        {/* Row 2 */}
        <Button
          onClick={() => inputNumber('7')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-7"
        >
          7
        </Button>
        <Button
          onClick={() => inputNumber('8')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-8"
        >
          8
        </Button>
        <Button
          onClick={() => inputNumber('9')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-9"
        >
          9
        </Button>
        <Button
          onClick={() => performOperation('-')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
          data-testid="subtract"
        >
          −
        </Button>

        {/* Row 3 */}
        <Button
          onClick={() => inputNumber('4')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-4"
        >
          4
        </Button>
        <Button
          onClick={() => inputNumber('5')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-5"
        >
          5
        </Button>
        <Button
          onClick={() => inputNumber('6')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-6"
        >
          6
        </Button>
        <Button
          onClick={() => performOperation('+')}
          className="bg-orange-500 hover:bg-orange-600 text-white"
          data-testid="add"
        >
          +
        </Button>

        {/* Row 4 */}
        <Button
          onClick={() => inputNumber('1')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-1"
        >
          1
        </Button>
        <Button
          onClick={() => inputNumber('2')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-2"
        >
          2
        </Button>
        <Button
          onClick={() => inputNumber('3')}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-3"
        >
          3
        </Button>
        <Button
          onClick={handleEquals}
          className="row-span-2 bg-blue-500 hover:bg-blue-600 text-white"
          data-testid="equals"
        >
          =
        </Button>

        {/* Row 5 */}
        <Button
          onClick={() => inputNumber('0')}
          className="col-span-2 bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="number-0"
        >
          0
        </Button>
        <Button
          onClick={inputDecimal}
          className="bg-gray-700 hover:bg-gray-600 text-white"
          data-testid="decimal"
        >
          .
        </Button>
      </div>
    </div>
  );
};

export default Calculator;
