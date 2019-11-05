import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const DecimalButton = (props) => {
  const { value } = props;
  const { handleDecimalButton } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleDecimalButton(value)}
    >
      {value}
    </button>
  );
};

DecimalButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { DecimalButton as default };
