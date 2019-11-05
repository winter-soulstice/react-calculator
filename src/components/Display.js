import React, { useContext } from 'react';
import { NumberContext } from './NumberProvider';
import { DisplayStyles } from './styles';

const Display = () => {
  const {
    calc,
    number,
    storedNum,
    functionType,
  } = useContext(NumberContext);

  const main = !number.length && !storedNum ? '0' : number || storedNum;
  const bot = !storedNum ? 'Ready to Calculate' : `${storedNum} ${functionType} ${number}`;
  let zero;
  if (calc === true) {
    zero = '0';
  }

  return (
    <DisplayStyles>
      <h2>{calc ? zero : main}</h2>
      <p>{bot}</p>
    </DisplayStyles>
  );
};

export { Display as default };
