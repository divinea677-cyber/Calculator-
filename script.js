let currentOperand = '0';
let previousOperand = '';
let operation = undefined;

const currentScreen = document.getElementById('current-operand');
const previousScreen = document.getElementById('previous-operand');

function updateDisplay() {
    currentScreen.innerText = currentOperand;
    if (operation != null) {
        previousScreen.innerText = `${previousOperand} ${operation}`;
    } else {
        previousScreen.innerText = '';
    }
}

function appendNumber(number) {
    // Prevent multiple decimal points
    if (number === '.' && currentOperand.includes('.')) return;
    
    // Replace initial zero with the actual typed number
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = selectedOperator;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Can't divide by zero!");
                clearScreen();
                return;
            }
            computation = prev / current;
            break;
        case '%':
            computation = prev % current;
            break;
        default:
            return;
    }
    
    currentOperand = computation.toString();
    operation = undefined;
    previousOperand = '';
    updateDisplay();
}

function clearScreen() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function deleteNumber() {
    if (currentOperand === '0') return;
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.toString().slice(0, -1);
    }
    updateDisplay();
}
