import React from 'react';

import {
  BackButton,
  ClearButton,
  DecimalButton,
  EqualButton,
  FunctionButton,
  NegativeButton,
  NumberButton,
} from './buttons';
import Display from './Display';
import './styles/Styles.css';

const Calculator = () => (
  <div className="calculator">
    <div className="display">
      <Display />
    </div>
    <div className="number-pad">
      <ClearButton value="C" />
      <BackButton value="<-" />
      <NegativeButton value="+/-" />
      <FunctionButton value="*" />

      <NumberButton value={9} />
      <NumberButton value={8} />
      <NumberButton value={7} />
      <FunctionButton value="/" />

      <NumberButton value={6} />
      <NumberButton value={5} />
      <NumberButton value={4} />
      <FunctionButton value="+" />

      <NumberButton value={3} />
      <NumberButton value={2} />
      <NumberButton value={1} />
      <FunctionButton value="-" />

      <div className="zero-button">
        <NumberButton value={0} />

      </div>
      <DecimalButton value="." />
      <EqualButton value="=" />

    </div>
  </div>
);

export { Calculator as default };
