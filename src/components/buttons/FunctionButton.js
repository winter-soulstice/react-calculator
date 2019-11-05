import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const FunctionButton = (props) => {
  const { value } = props;
  const { handleSetCalcFunction } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleSetCalcFunction(value)}
    >
      {value}
    </button>
  );
};

FunctionButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { FunctionButton as default };
