let firstOperand;
let operator;
let secondOperand;

const display1 = document.querySelector('#display-1');
const display2 = document.querySelector('#display-2');

const clear = document.querySelector('#clear-operator');
const equal = document.querySelector('#equal-operator');
const numberButtons = [...document.querySelectorAll('.numbers')];
const operatorsButoons = [...document.querySelectorAll('.operators')]


// let the button tell their text content
for (let button of numberButtons) {
    button.addEventListener('click', () => updateDisplay(button.textContent, 1));
}

for (let operator of operatorsButoons) {
    operator.addEventListener('click', () => updateDisplay(operator.textContent, 2));
}

equal.addEventListener('click', () => console.log(equal.textContent));
clear.addEventListener('click', () => display1.textContent = '');


// this function update the display
function updateDisplay (textToDisplay, whatDisplay) {
    
    if (whatDisplay == 1) {
        display1.textContent += textToDisplay
    }
    
    else if (whatDisplay == 2) {
        display2.textContent = ''
        display2.textContent = textToDisplay
    }
    
    
    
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