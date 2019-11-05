import React, { useState } from 'react';
import PropTypes from 'prop-types';

const NumberContext = React.createContext();

const NumberProvider = (props) => {
  const [number, setNumber] = useState('');
  const [storedNum, setStoredNum] = useState('');
  const [functionType, setFunctionType] = useState('');
  const [calc, setCalc] = useState(false);

  const { children } = props;

  /* Function that sets the value that you are typing into the display.
   * We are checking that it there is only one decimal in the number
   * string and we are limiting the number length to 8 characters.
   * Think of this as more a tip calculator than one to get you
   * through your calculus exam. It takes in the buttonValue property
   * in NumberButton.js.
   */
  const handleSetDisplayValue = (num) => {
    if (calc === false) {
      // When the input is not multiply
      if (!number.includes('.') || num !== '.') {
        // Display multiple numbers/string next to each other
        setNumber(`${(number + num).replace(/^0+/, '')}`);
      }
    }
  };

  /* Function to take in a string and store it.
   * Function is used as a helper function.
   */
  const handleSetStoreValue = () => {
    setStoredNum(number);
    setNumber('');
  };

  /* Function to handle decimal button
   */
  const handleDecimalButton = (value) => {
    if (calc === false) {
      if (number === '0' || number === '') {
        return setNumber('.0');
      } if (number === storedNum) {
        const newVal = String(Number(number) * 0.1);
        return setNumber(newVal);
      }
      return handleSetDisplayValue(value);
    }
    return value;
  };

  /* Function to delete your previously entered characters.
   * This function gets passed into Back button.
   */
  const handleBackButton = () => {
    if (number !== '') {
      const deleted = number.slice(0, number.length - 1);
      setNumber(deleted);
    }
  };

  /* Function is where you get your math function. It sets
   * if you are adding, subtracting, dividing, or multiplying.
   * This gets passed into Function button
   */
  const handleSetCalcFunction = (type) => {
    if (number) {
      setFunctionType(type);
      handleSetStoreValue();
    }
    if (storedNum) {
      setFunctionType(type);
    }
  };

  /* Function to clear everything back to 0.
   * Function get passed into clear button.
   */
  const handleClearValue = () => {
    setCalc(false);
    setFunctionType('');
    setNumber('');
    setStoredNum('');
  };

  /* Function that toggles the negative button. Makes either the
   * stored value or displayed value negative.
   */
  const handleToggleNegative = () => {
    if (number) {
      if (number > 0) {
        setNumber(`-${number}`);
      } else if (number < 0) {
        setNumber(`${Math.abs(number)}`);
      } else {
        const positive = number.slice(1);
        setNumber(positive);
      }
    } else if (storedNum > 0) {
      setStoredNum(`-${storedNum}`);
    } else if (storedNum < 0) {
      setStoredNum(`${Math.abs(storedNum)}`);
    } else {
      const positive = number.slice(1);
      setNumber(positive);
    }
  };

  const calcClear = () => {
    setFunctionType('');
    setNumber('');
  };

  const doMath = () => {
    // When both the numbers are set
    if (number && storedNum) {
      // Switch statement involving the four cases
      // In each case calculate and store the number
      const store = storedNum;
      const num = number;
      if (calc === false) {
        setCalc(true);
      }
      switch (functionType) {
        case '+':
          calcClear();
          setStoredNum(`${Math.round(`${(parseFloat(store) + parseFloat(num)) * 100}`) / 100}`);
          break;
        case '-':
          calcClear();
          setStoredNum(`${Math.round(`${(parseFloat(store) - parseFloat(num)) * 100}`) / 100}`);
          break;
        case '*':
          calcClear();
          setStoredNum(`${Math.round(`${(parseFloat(store) * parseFloat(num)) * 100}`) / 100}`);
          break;
        case '/':
          calcClear();
          setStoredNum(`${Math.round(`${(parseFloat(store) / parseFloat(num)) * 100}`) / 100}`);
          break;
        default:
          break;
      }
    }
  };

  // Creates a provider with all the functions, number, and storedNum
  return (
    <NumberContext.Provider
      value={{
        calc,
        doMath,
        functionType,
        handleBackButton,
        handleClearValue,
        handleDecimalButton,
        handleSetCalcFunction,
        handleSetDisplayValue,
        handleSetStoreValue,
        handleToggleNegative,
        number,
        storedNum,
        setCalc,
        setNumber,
      }}
    >
      {children}
    </NumberContext.Provider>
  );
};

NumberProvider.propTypes = {
  children: PropTypes.instanceOf(Object).isRequired,
};

export {
  NumberContext,
  NumberProvider,
};
