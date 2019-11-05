import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const DotButton = (props) => {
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

DotButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { DotButton as default };
