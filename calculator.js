let firstNum = 0;
let secondNum = 0;
let operator = "";

function add(a, b) {
    return a + b;
}

function substract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(a, b, op) {
    switch (op) {
        case "+":
            return add(a, b);
        case "-":
            return substract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
    }
}

function enterDigit(a) {
    firstNum = Number(firstNum + "" + a);
    updateDisplay();
}

function updateDisplay() {
    display.textContent = firstNum;
}

function clear() {
    firstNum = 0;
    secondNum = 0;
    updateDisplay();
}

const display = document.querySelector(".display");

const buttonAdd = document.querySelector(".add");
const buttonSubstract = document.querySelector(".substract");
const buttonMultiply = document.querySelector(".multiply");
const buttonDivide = document.querySelector("divide");
const buttonEqual = document.querySelector(".equal");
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