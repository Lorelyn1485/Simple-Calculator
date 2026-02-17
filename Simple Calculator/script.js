document.addEventListener("DOMContentLoaded", () => {

const calcDisplay = document.getElementById("calc-display");
const calcKeys = document.querySelectorAll(".calc-keys button");

let calcExpression = "";


calcKeys.forEach(key => {
    key.addEventListener("click", () => {
        const value = key.textContent;

        if (value === "C") {
        calcExpression = "";
        calcDisplay.value = "";
        } else if (value === "=") {
        try {
            calcDisplay.value = eval(calcExpression);
            calcExpression = calcDisplay.value;
        } catch {
            calcDisplay.value = "Error";
            calcExpression = "";
        }
        }  else if (value === "x") {
          // Backspace: remove last character
            calcExpression = calcExpression.slice(0, -1);
            calcDisplay.value = calcExpression;
         } else {
            calcExpression += value;
            calcDisplay.value = calcExpression;
        }
    });
    });

    });