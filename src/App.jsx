import { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  const enterNumber = (number) => {
    if (newNumber) {
      setDisplay(number);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? number : display + number);
    }
  };

  const chooseOperator = (sign) => {
    setFirstNumber(Number(display));
    setOperator(sign);
    setNewNumber(true);
  };

  const calculate = () => {
    if (operator === null || firstNumber === null) return;

    const secondNumber = Number(display);
    let answer;

    if (operator === '+') answer = firstNumber + secondNumber;
    if (operator === '-') answer = firstNumber - secondNumber;
    if (operator === '*') answer = firstNumber * secondNumber;
    if (operator === '/') {
      answer = secondNumber === 0 ? 'Error' : firstNumber / secondNumber;
    }

    setDisplay(String(answer));
    setFirstNumber(null);
    setOperator(null);
    setNewNumber(true);
  };

  const clear = () => {
    setDisplay('0');
    setFirstNumber(null);
    setOperator(null);
    setNewNumber(false);
  };

  const deleteNumber = () => {
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  };

  return (
    <div className="calculator">
      <h1>Victor Calculator</h1>

      <div className="display">{display}</div>

      <div className="buttons">
        <button onClick={clear}>AC</button>
        <button onClick={deleteNumber}>DEL</button>
        <button onClick={() => chooseOperator('/')}>÷</button>
        <button onClick={() => chooseOperator('*')}>×</button>

        <button onClick={() => enterNumber('7')}>7</button>
        <button onClick={() => enterNumber('8')}>8</button>
        <button onClick={() => enterNumber('9')}>9</button>
        <button onClick={() => chooseOperator('-')}>−</button>

        <button onClick={() => enterNumber('4')}>4</button>
        <button onClick={() => enterNumber('5')}>5</button>
        <button onClick={() => enterNumber('6')}>6</button>
        <button onClick={() => chooseOperator('+')}>+</button>

        <button onClick={() => enterNumber('1')}>1</button>
        <button onClick={() => enterNumber('2')}>2</button>
        <button onClick={() => enterNumber('3')}>3</button>
        <button onClick={calculate}>=</button>

        <button onClick={() => enterNumber('0')}>0</button>
        <button onClick={() => enterNumber('.')}>.</button>
      </div>
    </div>
  );
}

export default App;