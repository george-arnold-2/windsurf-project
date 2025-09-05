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
    type?: 'number' | 'operator' | 'function' | 'equals';
  }> = ({ onClick, className = '', children, 'data-testid': testId, type = 'number' }) => {
    const baseClasses = "h-14 text-2xl font-bold rounded-xl transition-all duration-150 active:scale-95 shadow-lg border-2";
    
    const typeClasses = {
      number: "bg-gray-100 hover:bg-gray-200 text-gray-900 border-gray-300 shadow-gray-200/50",
      operator: "bg-orange-500 hover:bg-orange-600 text-white border-orange-400 shadow-orange-300/50",
      function: "bg-gray-400 hover:bg-gray-500 text-white border-gray-300 shadow-gray-300/50",
      equals: "bg-orange-500 hover:bg-orange-600 text-white border-orange-400 shadow-orange-300/50"
    };

    return (
      <button
        onClick={onClick}
        data-testid={testId}
        className={`${baseClasses} ${typeClasses[type]} ${className}`}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="w-80 mx-auto mt-8 bg-black rounded-3xl shadow-2xl p-6 border-4 border-gray-800">
      {/* Display */}
      <div className="mb-6">
        <div 
          className="bg-gray-900 rounded-2xl p-6 text-right text-white text-4xl font-light min-h-[80px] flex items-center justify-end overflow-hidden border-2 border-gray-700"
          data-testid="display"
        >
          {state.display}
        </div>
      </div>
      
      {/* Button Grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1: Function buttons */}
        <Button
          onClick={clear}
          className="col-span-2"
          type="function"
          data-testid="clear"
        >
          AC
        </Button>
        <Button
          onClick={() => performOperation('/')}
          type="operator"
          data-testid="divide"
        >
          ÷
        </Button>
        <Button
          onClick={() => performOperation('*')}
          type="operator"
          data-testid="multiply"
        >
          ×
        </Button>

        {/* Row 2: Numbers 7-9 and subtract */}
        <Button
          onClick={() => inputNumber('7')}
          type="number"
          data-testid="number-7"
        >
          7
        </Button>
        <Button
          onClick={() => inputNumber('8')}
          type="number"
          data-testid="number-8"
        >
          8
        </Button>
        <Button
          onClick={() => inputNumber('9')}
          type="number"
          data-testid="number-9"
        >
          9
        </Button>
        <Button
          onClick={() => performOperation('-')}
          type="operator"
          data-testid="subtract"
        >
          −
        </Button>

        {/* Row 3: Numbers 4-6 and add */}
        <Button
          onClick={() => inputNumber('4')}
          type="number"
          data-testid="number-4"
        >
          4
        </Button>
        <Button
          onClick={() => inputNumber('5')}
          type="number"
          data-testid="number-5"
        >
          5
        </Button>
        <Button
          onClick={() => inputNumber('6')}
          type="number"
          data-testid="number-6"
        >
          6
        </Button>
        <Button
          onClick={() => performOperation('+')}
          type="operator"
          data-testid="add"
        >
          +
        </Button>

        {/* Row 4: Numbers 1-3 and equals (spans 2 rows) */}
        <Button
          onClick={() => inputNumber('1')}
          type="number"
          data-testid="number-1"
        >
          1
        </Button>
        <Button
          onClick={() => inputNumber('2')}
          type="number"
          data-testid="number-2"
        >
          2
        </Button>
        <Button
          onClick={() => inputNumber('3')}
          type="number"
          data-testid="number-3"
        >
          3
        </Button>
        <Button
          onClick={handleEquals}
          className="row-span-2 h-[7.5rem]"
          type="equals"
          data-testid="equals"
        >
          =
        </Button>

        {/* Row 5: 0 (spans 2 cols) and decimal */}
        <Button
          onClick={() => inputNumber('0')}
          className="col-span-2"
          type="number"
          data-testid="number-0"
        >
          0
        </Button>
        <Button
          onClick={inputDecimal}
          type="number"
          data-testid="decimal"
        >
          .
        </Button>
      </div>
    </div>
  );
};

export default Calculator;
