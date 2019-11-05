import React, { useContext } from 'react';
import PropTypes from 'prop-types';

import { NumberContext } from '../NumberProvider';

const EqualButton = (props) => {
  const { value } = props;
  const { doMath } = useContext(NumberContext);

  return (
    <button
      type="button"
      onClick={() => doMath()}
    >
      {value}
    </button>
  );
};

EqualButton.propTypes = {
  value: PropTypes.string.isRequired,
};

export { EqualButton as default };
