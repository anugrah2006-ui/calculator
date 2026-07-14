let currentInput = '0';
let previousInput = '';
let operation = undefined;

const currentElement = document.getElementById('current');
const historyElement = document.getElementById('history');

function updateDisplay() {
    currentElement.innerText = currentInput;
    if (operation != null) {
        let opSymbol = operation;
        if (opSymbol === '^2') opSymbol = 'x²';
        else if (opSymbol === '^3') opSymbol = 'x³';
        
        if (operation === '^2' || operation === '^3') {
            historyElement.innerText = `${previousInput} ${opSymbol}`;
        } else {
            historyElement.innerText = `${previousInput} ${opSymbol}`;
        }
    } else {
        historyElement.innerText = '';
    }
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = undefined;
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput = currentInput.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentInput === '' && previousInput === '') return;
    
    // For single operand operations
    if (op === '^2' || op === '^3') {
        if (currentInput !== '') {
            operation = op;
            previousInput = currentInput;
            currentInput = '';
            compute();
        }
        return;
    }

    if (previousInput !== '') {
        compute();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (operation === '^2') {
        if (isNaN(prev)) return;
        computation = prev * prev;
    } else if (operation === '^3') {
        if (isNaN(prev)) return;
        computation = prev * prev * prev;
    } else {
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
                    computation = "infinite solution";
                } else {
                    computation = prev / current;
                }
                break;
            default:
                return;
        }
    }
    currentInput = computation.toString();
    operation = undefined;
    previousInput = '';
    updateDisplay();
}

document.addEventListener('keydown', (event) => {
    if ((event.key >= '0' && event.key <= '9') || event.key === '.') {
        appendNumber(event.key);
    } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        chooseOperation(event.key);
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        compute();
    } else if (event.key === 'Backspace') {
        if (currentInput !== '0' && currentInput !== '') {
            currentInput = currentInput.slice(0, -1);
            if (currentInput === '') currentInput = '0';
            updateDisplay();
        }
    } else if (event.key === 'Escape' || event.key === 'Delete') {
        clearDisplay();
    }
});
