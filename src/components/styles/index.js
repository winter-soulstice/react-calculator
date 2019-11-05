import styled from 'styled-components';

const CalculatorStyles = styled.div`
  background-color: #343a40;
  max-width: 100%;
  height: 100vh;
  display: grid;
  justify-items: center;
  grid-template-areas: 
    'display'
    'numbers';
  button {
    width: 100%;
    height: 4rem;
    border-radius: 1.25rem;
    border: 0.25 rem solid #060f0e;
    font-size: 2rem;
    color: yellow;
    font-family: 'Arial', serif;
    background: #474747;
    &:focus {
      outline: none;
    }
  }
  .display {
    font-family: 'Arial', serif;
    font-weight: 600;
    grid-area: display;
    h1 {
      font-size: 4rem;
      color: white;
      text-align: center;
      margin: 2.5rem 0;
    }
  }
  .number-pad {
    grid-area: numbers;
    display: grid;
    grid-gap: 0.625rem;
    grid-template-columns: repeat(4, 1fr);
    padding: 0rem 0rem 2.375rem;
    width: 28.125rem;
    .button-div: focus {
      outline: none;
    }
  }
  .zero-button {
    grid-column: 1/3;
  }
`;

const DisplayStyles = styled.div`
  display: grid;
  grid-template-rows: 5.625rem 3.125rem;
  grid-template-columns: 1fr;
  border: 0.25 solid #0606fe;
  margin: .625rem;
  width: 43.75rem;
  align-items: center;
  border-radius: 1.25rem;
  background: #007bff;
  h2,
  p {
    text-align: center;
    color: #fd7e14;
  }
  h2 {
    font-size: 3rem;
    margin: 0;
    text-align:right;
    padding: .875rem 1.25rem;
  }
  p {
    margin: 0.375rem 0;
  }
`;

export {
  CalculatorStyles,
  DisplayStyles,
};
