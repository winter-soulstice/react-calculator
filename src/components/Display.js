import React, { useContext } from 'react';
import { NumberContext } from './NumberProvider';
import { DisplayStyles } from './styles';

const Display = () => {
  const { number, storedNum, functionType } = useContext(NumberContext);

  const main = !number.length && !storedNum ? '0' : number || storedNum;
  const bot = !storedNum ? 'Ready to Calculate' : `${storedNum} ${functionType} ${number}`;

  return (
    <DisplayStyles>
      <h2>{main}</h2>
      <p>{bot}</p>
    </DisplayStyles>
  );
};

export { Display as default };
