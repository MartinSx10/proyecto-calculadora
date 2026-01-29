const screen = document.querySelector('.screen');
const buttons = document.querySelectorAll('button');

let currentValue = '0';
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateScreen() {
  screen.textContent = currentValue;
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();

    if (!isNaN(value)) {
      inputNumber(value);
    } else {
      handleOperator(value);
    }
    updateScreen();
  });
});

function inputNumber(num) {
  if (waitingForSecondValue) {
    currentValue = num;
    waitingForSecondValue = false;
  } else {
    currentValue = currentValue === '0' ? num : currentValue + num;
  }
}

function handleOperator(op) {
  switch (op) {
    case 'C':
      currentValue = '0';
      firstValue = null;
      operator = null;
      waitingForSecondValue = false;
      break;

    case '←':
      currentValue = currentValue.length > 1
        ? currentValue.slice(0, -1)
        : '0';
      break;

    case '+':
    case '−':
    case '×':
    case '÷':
      firstValue = parseFloat(currentValue);
      operator = op;
      waitingForSecondValue = true;
      break;

    case '=':
      if (operator && firstValue !== null) {
        currentValue = calculate(
          firstValue,
          parseFloat(currentValue),
          operator
        );
        operator = null;
        firstValue = null;
      }
      break;
  }
}

function calculate(a, b, op) {
  switch (op) {
    case '+': return (a + b).toString();
    case '−': return (a - b).toString();
    case '×': return (a * b).toString();
    case '÷': return b === 0 ? 'Error' : (a / b).toString();
  }
}
