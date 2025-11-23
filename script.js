// Array to store calculation history
let history=[];

// Array to store calculation history
function add(num1, num2){
    const result=num1+num2;
    saveToHistory(num1,num2,"+",result);
    return result;
}

function subtract(num1, num2){
    const result=num1-num2;
    saveToHistory(num1,num2,"-",result);
    return result;
}

function multiply(num1, num2){
    const result=num1*num2;
    saveToHistory(num1,num2,"*",result);
    return result;
}

function divide(num1, num2){
    if(num2===0){
        console.log("Division by zero is not allowed.");
        return null;
    }
    const result=num1/num2;
    saveToHistory(num1,num2,"/",result);
    return result;
}

function saveToHistory(num1, num2, operator, result){
    history.push({num1, num2, operator, result});
}

// Display history

function viewHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }

    console.log("----- Calculation History -----");
    history.forEach((calc, index) => {
        console.log(
            `${index + 1}. ${calc.number1} ${calc.operator} ${calc.number2} = ${calc.result}`
        );
    });
}

// Example 
console.log(add(5, 3));       
console.log(multiply(4, 2));  
console.log(divide(10, 2));   

viewHistory();