import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const FunctionButton = (props) => {
  const { value } = props;
  const { handleSetCalcFunction, setCalc } = useContext(NumberContext);
  const handleClick = (val) => {
    handleSetCalcFunction(val);
    setCalc(false);
  };

  return (
    <button
      type="button"
      onClick={() => handleClick(value)}
    >
      {value}
    </button>
  );
};

FunctionButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { FunctionButton as default };
