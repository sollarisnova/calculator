let firstOperand;
let operator;
let secondOperand;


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