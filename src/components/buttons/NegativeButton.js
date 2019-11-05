import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const NegativeButton = (props) => {
  const { value } = props;
  const { handleToggleNegative } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleToggleNegative()}
    >
      {value}
    </button>
  );
};

NegativeButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { NegativeButton as default };
