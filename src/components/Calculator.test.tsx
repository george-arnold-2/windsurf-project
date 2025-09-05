import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import Calculator from './Calculator';

describe('Calculator', () => {
  beforeEach(() => {
    render(<Calculator />);
  });

  describe('Display', () => {
    it('should show initial display value of 0', () => {
      const display = screen.getByTestId('display');
      expect(display).toHaveTextContent('0');
    });

    it('should update display when number buttons are clicked', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      expect(display).toHaveTextContent('5');
      
      fireEvent.click(screen.getByTestId('number-3'));
      expect(display).toHaveTextContent('53');
    });

    it('should replace 0 with first number clicked', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-7'));
      expect(display).toHaveTextContent('7');
    });
  });

  describe('Basic Operations', () => {
    it('should perform addition correctly', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('8');
    });

    it('should perform subtraction correctly', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('subtract'));
      fireEvent.click(screen.getByTestId('number-4'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('5');
    });

    it('should perform multiplication correctly', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-6'));
      fireEvent.click(screen.getByTestId('multiply'));
      fireEvent.click(screen.getByTestId('number-7'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('42');
    });

    it('should perform division correctly', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-8'));
      fireEvent.click(screen.getByTestId('divide'));
      fireEvent.click(screen.getByTestId('number-2'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('4');
    });

    it('should handle division by zero', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('divide'));
      fireEvent.click(screen.getByTestId('number-0'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('0');
    });
  });

  describe('Decimal Operations', () => {
    it('should add decimal point correctly', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-1'));
      fireEvent.click(screen.getByTestId('number-4'));
      
      expect(display).toHaveTextContent('3.14');
    });

    it('should not add multiple decimal points', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-1'));
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-4'));
      
      expect(display).toHaveTextContent('3.14');
    });

    it('should start with 0. when decimal is first input', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-5'));
      
      expect(display).toHaveTextContent('0.5');
    });

    it('should perform operations with decimal numbers', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-2'));
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('number-1'));
      fireEvent.click(screen.getByTestId('decimal'));
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('4');
    });
  });

  describe('Clear Function', () => {
    it('should clear display and reset calculator state', () => {
      const display = screen.getByTestId('display');
      
      // Perform some operations
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('number-3'));
      
      // Clear
      fireEvent.click(screen.getByTestId('clear'));
      
      expect(display).toHaveTextContent('0');
      
      // Should be able to start fresh calculation
      fireEvent.click(screen.getByTestId('number-7'));
      expect(display).toHaveTextContent('7');
    });
  });

  describe('Chained Operations', () => {
    it('should handle chained operations without equals', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('multiply'));
      
      expect(display).toHaveTextContent('8');
      
      fireEvent.click(screen.getByTestId('number-2'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('16');
    });

    it('should handle multiple operations in sequence', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-1'));
      fireEvent.click(screen.getByTestId('number-0'));
      fireEvent.click(screen.getByTestId('subtract'));
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('multiply'));
      fireEvent.click(screen.getByTestId('number-2'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('19');
    });
  });

  describe('Edge Cases', () => {
    it('should handle clicking equals without operation', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('5');
    });

    it('should handle clicking operation buttons consecutively', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-5'));
      fireEvent.click(screen.getByTestId('add'));
      fireEvent.click(screen.getByTestId('multiply'));
      fireEvent.click(screen.getByTestId('number-3'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('15');
    });

    it('should handle large numbers', () => {
      const display = screen.getByTestId('display');
      
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('multiply'));
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('number-9'));
      fireEvent.click(screen.getByTestId('equals'));
      
      expect(display).toHaveTextContent('998001');
    });
  });

  describe('UI Elements', () => {
    it('should render all number buttons', () => {
      for (let i = 0; i <= 9; i++) {
        expect(screen.getByTestId(`number-${i}`)).toBeInTheDocument();
      }
    });

    it('should render all operation buttons', () => {
      expect(screen.getByTestId('add')).toBeInTheDocument();
      expect(screen.getByTestId('subtract')).toBeInTheDocument();
      expect(screen.getByTestId('multiply')).toBeInTheDocument();
      expect(screen.getByTestId('divide')).toBeInTheDocument();
      expect(screen.getByTestId('equals')).toBeInTheDocument();
    });

    it('should render clear and decimal buttons', () => {
      expect(screen.getByTestId('clear')).toBeInTheDocument();
      expect(screen.getByTestId('decimal')).toBeInTheDocument();
    });

    it('should render display', () => {
      expect(screen.getByTestId('display')).toBeInTheDocument();
    });
  });
});
