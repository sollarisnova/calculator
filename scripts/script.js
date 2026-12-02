let firstOperand;
let operator;
let secondOperand;

const display = document.querySelector('#display');
const allButtons = [...document.querySelectorAll('div button')];


// let the button tell their text content
for (let button of allButtons) {
    button.addEventListener('click', () => console.log(button.textContent));
}

// this function update the display
function updateDisplay (textToDisplay) {
    display.textContent = textToDisplay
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