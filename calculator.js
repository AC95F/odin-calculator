let firstNum = 0;
let secondNum = 0;
let operator = "";
let swapToSecond = false;

function operate() {
    if (secondNum == 0 && operator == "/") {
        display.textContent = "(ㆆ_ㆆ)";
        swapToSecond = false;
        firstNum = 0;
        secondNum = 0;
        return;
    }
    switch (operator) {
        case "+":
            firstNum = firstNum + secondNum;
            break;
        case "-":
            firstNum = firstNum - secondNum;
            break;
        case "*":
            firstNum = firstNum * secondNum;
            break;
        case "/":
            firstNum = firstNum / secondNum;
            break;
    }
    swapToSecond = false;
    updateDisplay();
}

function enterDigit(a) {
    if (!swapToSecond) {
        firstNum = Number(firstNum + "" + a);
    }
    else {
        secondNum = Number(secondNum + "" + a)
    }
    
    updateDisplay();
}

function updateDisplay() {
    if (!swapToSecond) {
        display.textContent = firstNum;
    }
    else {
        display.textContent = secondNum;
    }
    
}

function clear() {
    firstNum = 0;
    secondNum = 0;
    swapToSecond = false;
    updateDisplay();
}

function swapWorkingNumber() {
    if (!swapToSecond) {
        swapToSecond = true;
    }
    else {
        operate();
    }
    secondNum = 0;
}

const display = document.querySelector(".display");

const buttonAdd = document.querySelector(".add");
buttonAdd.addEventListener("click", () => {
    operator = "+";
    swapWorkingNumber();
});

const buttonSubstract = document.querySelector(".substract");
buttonSubstract.addEventListener("click", () => {
    operator = "-";
    swapWorkingNumber();
});

const buttonMultiply = document.querySelector(".multiply");
buttonMultiply.addEventListener("click", () => {
    operator = "*";
    swapWorkingNumber();
});

const buttonDivide = document.querySelector(".divide");
buttonDivide.addEventListener("click", () => {
    operator = "/";
    swapWorkingNumber();
});

const buttonEqual = document.querySelector(".equal");
buttonEqual.addEventListener("click", operate);


const buttonClear = document.querySelector(".clear");
buttonClear.addEventListener("click", clear);

const buttonZero = document.querySelector(".zero");
buttonZero.addEventListener("click", () => {
    enterDigit(0);
});

const buttonOne = document.querySelector(".one");
buttonOne.addEventListener("click", () => {
    enterDigit(1);
});

const buttonTwo = document.querySelector(".two");
buttonTwo.addEventListener("click", () => {
    enterDigit(2);
});

const buttonThree = document.querySelector(".three");
buttonThree.addEventListener("click", () => {
    enterDigit(3);
});

const buttonFour = document.querySelector(".four");
buttonFour.addEventListener("click", () => {
    enterDigit(4);
});

const buttonFive = document.querySelector(".five");
buttonFive.addEventListener("click", () => {
    enterDigit(5);
});

const buttonSix = document.querySelector(".six");
buttonSix.addEventListener("click", () => {
    enterDigit(6);
});

const buttonSeven = document.querySelector(".seven");
buttonSeven.addEventListener("click", () => {
    enterDigit(7);
});

const buttonEight = document.querySelector(".eight");
buttonEight.addEventListener("click", () => {
    enterDigit(8);
});

const buttonNine = document.querySelector(".nine");
buttonNine.addEventListener("click", () => {
    enterDigit(9);
});

updateDisplay();