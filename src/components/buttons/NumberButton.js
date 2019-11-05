import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const NumberButton = (props) => {
  const { value } = props;
  const { handleSetDisplayValue } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleSetDisplayValue(value)}
    >
      {value}
    </button>
  );
};

NumberButton.propTypes = {
  value: PropTypes.number.isRequired,
};

export { NumberButton as default };
