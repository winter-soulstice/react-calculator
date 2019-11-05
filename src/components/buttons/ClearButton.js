import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const ClearButton = (props) => {
  const { value } = props;
  const { handleClearValue } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleClearValue()}
    >
      {value}
    </button>
  );
};

ClearButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { ClearButton as default };
