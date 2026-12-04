let firstOperand;
let operator;
let secondOperand;
let resultShowed;

const display1 = document.querySelector('#display-1');
const display2 = document.querySelector('#display-2');

const operatorsButoons = [...document.querySelectorAll('.operators')]
const equal = document.querySelector('#equal-operator');
const clearButton = document.querySelector('#clear-operator');
const backSpaceButton = document.querySelector('#back-space');
const numberButtons = [...document.querySelectorAll('.numbers')];
const point = document.querySelector('#point');

document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= 9) {
        updateDisplay(key, 1)
    }

    if (key === '.') {
        addPoint()
    }

    if (['/', '*', '-', '+'].includes(key)){
        updateDisplay(key, 2)
    }

    if(key === 'Enter'){
        equalOperation(firstOperand, operator, secondOperand)
    }

    if (key === 'Backspace') {
        backspace()
    }

    if (key === 'Delete') {
      clear()  
    }

});



// let the button tell their text content
for (let button of numberButtons) {
    button.addEventListener('click', () => updateDisplay(button.textContent, 1));
}

for (let operator of operatorsButoons) {
    operator.addEventListener('click', () => updateDisplay(operator.textContent, 2));
}

// eventlistener for specific buttons
equal.addEventListener('click', () => equalOperation(firstOperand, operator, secondOperand));
clearButton.addEventListener('click', () => clear());
point.addEventListener('click', () => addPoint());
backSpaceButton.addEventListener('click', () => backspace());




// this function update the display
function updateDisplay (textToDisplay, whatDisplay) {

    if (resultShowed == 1) {
        display1.textContent = ''
        resultShowed = 0;
    }
    
    switch (whatDisplay) {
        case 1:
        display1.textContent += textToDisplay;
        break;

    case 2:
        if(!display1.textContent) {
            display2.textContent = textToDisplay;
            operator = display2.textContent;
        }

        else {
            display2.textContent = ''
            display2.textContent = textToDisplay
            operator = display2.textContent;
            firstOperand = +display1.textContent;
            display1.textContent = '';
        }
        break;
    }
}


// this function check if the user is trying to divide by zero annd show an error
function equalOperation (firstOperand, operator, secondOperand) {
    resultShowed = 1;
    secondOperand = +display1.textContent;

    if (operator == '/' && secondOperand == 0) {
        display1.textContent = 'ERROR'
    }

    else {
        let showNumber = operate(firstOperand, operator, secondOperand);
        console.log({showNumber});
        if (!Number.isInteger(showNumber)) {
            showNumber = showNumber.toFixed(2);
        }

        firstOperand = showNumber;
        
        display1.textContent = showNumber;  

    }
    
}

function clear (){
    firstOperand = 0;
    operator = 0;
    secondOperand = 0;
    display1.textContent = '';
    display2.textContent = '';
}

function addPoint () {

    if(!display1.textContent.includes('.')){
        display1.textContent += '.'
    }
}

function backspace () {
    display1.textContent = display1.textContent.slice(0, -1);
}



// take the operands and a operator and call the respective mathematical function
function operate (firstOperand, operator, secondOperand) {
    switch (operator) {
        
        case '+': 
            return add(firstOperand, secondOperand);
            break;
        
        case '-': 
            return sustract(firstOperand, secondOperand);
            break;
        
        case '*':
            return multiply(firstOperand, secondOperand);
            break;
            
        case '/':
            return divide(firstOperand, secondOperand);
            break;
    }   
}


//                          mathematical functions
function add(a, b) {
    return a + b;
}
function sustract (a, b) {
    return a - b;
}
function multiply (a, b) {
    return a * b;
}
function divide (a, b) {
    return a / b;
}