import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const BackButton = (props) => {
  const { value } = props;
  const { handleBackButton } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => handleBackButton()}
    >
      {value}
    </button>
  );
};

BackButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { BackButton as default };
