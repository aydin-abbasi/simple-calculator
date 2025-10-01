/* ---------------------- Calculator Logic ------------------ */
const INPUT = document.getElementById("input");
const OUTPUT = document.getElementById("output");
const BINARYS = ["+", "-", "*", "/", "%", "^"];
const UNARYS = ["|x|", "⌊x⌋", "⌈x⌉", "≈"];
let flag = false;


/* ---------------------- Button Support ------------------ */
document.addEventListener("click", (e) => {
  if (INPUT.contains(e.target)) {
    return;
  }
  switch (true) {
    case e.target.value === "⌫":
      INPUT.value = INPUT.value.slice(0, -1);
      break;

    case e.target.value === "=":
      calculate();
      break;

    case e.target.value === "C":
      INPUT.value = "";
      OUTPUT.textContent = "";
      break;
    case e.target.classList.contains("number"):
        if(flag) {
          OUTPUT.textContent = "";
          INPUT.value = e.target.value;
          flag = false;
        }else {
          INPUT.value += e.target.value; 
        }
      break;
    
    case e.target.value === ".":
      if (INPUT.value === "") {
        INPUT.value = "0.";
      }
      if(BINARYS.includes(INPUT.value.slice(-1))) {
        INPUT.value += "0.";
      }
      if(isNumber(INPUT.value.slice(-1))) {
        INPUT.value += e.target.value;
      }
      break;

    case UNARYS.includes(e.target.value):
      if(INPUT.value === "") break;
      switch (e.target.value) {
        case "|x|":
          OUTPUT.textContent = Math.abs(INPUT.value);
          INPUT.value = "";
          flag = true;
          break;
        case "⌊x⌋":
          OUTPUT.textContent = Math.floor(INPUT.value);
          INPUT.value = "";
          flag = true;
          break;
        case "⌈x⌉":
          OUTPUT.textContent = Math.ceil(INPUT.value);
          INPUT.value = "";
          flag = true;
          break;
        case "≈":
          OUTPUT.textContent = Math.round(INPUT.value);
          INPUT.value = "";
          flag = true;
          break;
        
        default:
          break;
      }
      break;
    
    case e.target.classList.contains("binary"):
      if(INPUT.value === "") {
        if(BINARYS.includes(OUTPUT.textContent.slice(-1).replace("×", "*").replace("÷", "/"))) {
          OUTPUT.textContent = OUTPUT.textContent.slice(0, -1) + e.target.value;
        }else if(isNumber(OUTPUT.textContent)) {
          OUTPUT.textContent += e.target.value;
          flag = false
        }else {
          break;
        }
      }else if(INPUT.value[0] === "-") {
        OUTPUT.textContent += "(" + INPUT.value + ")" + e.target.value;
      }else {
        OUTPUT.textContent += INPUT.value + e.target.value;
      }
      INPUT.value = "";
      break;

    case e.target.value === "+/-":
      if(INPUT.value === "") break;
      if (INPUT.value[0] === "-") {
        INPUT.value = INPUT.value.slice(1);
      }else {
        INPUT.value = "-" + INPUT.value;
      }
  
    default:
      break;
  }
});


/* ---------------------- Keyboard Support ------------------ */
document.addEventListener("keydown", (e) => {
  if (INPUT.contains(e.target)) {
    return;
  }
  switch (true) {
    case e.key === "Backspace":
      if(flag) {
        INPUT.value = "";
        flag = false;
      }else {
        INPUT.value = INPUT.value.slice(0, -1);
      }
      break;

    case e.key === "c" || e.key === "C":
      INPUT.value = "";
      OUTPUT.textContent = "";
      break;
    
    case e.key === "Enter":
      calculate();
      break;

    case e.key === " ":
      break;
    
    case isNumber(e.key):
        if(flag) {
          OUTPUT.textContent = "";
          INPUT.value = e.key;
          flag = false;
        }else {
          INPUT.value += e.key; 
        }
      break;

    case e.key === ".":
      if (INPUT.value === "") {
        INPUT.value = "0.";
      }
      if(BINARYS.includes(INPUT.value.slice(-1))) {
        INPUT.value += "0.";
      }
      if(isNumber(INPUT.value.slice(-1))) {
        INPUT.value += e.target.value;
      }
      break;

    case BINARYS.includes(e.key):
      if(INPUT.value === "") {
        if(BINARYS.includes(OUTPUT.textContent.slice(-1).replace("×", "*").replace("÷", "/"))) {
          OUTPUT.textContent = OUTPUT.textContent.slice(0, -1) + e.key.replace("*", "×").replace("/", "÷");
        }else if(isNumber(OUTPUT.textContent)) {
          OUTPUT.textContent += e.key.replace("*", "×").replace("/", "÷"); 
          flag = false
        }else {
          break;
        }
      }else if(INPUT.value[0] === "-") {
        OUTPUT.textContent += "(" + INPUT.value + ")" + e.target.value;e.key.replace("*", "×").replace("/", "÷");
      }else {
        OUTPUT.textContent += INPUT.value + e.key.replace("*", "×").replace("/", "÷");
      }
      INPUT.value = "";
      break;

    default:
      break;
  }
})


/* ---------------------- Helper Functions ------------------ */

// Function to get the maximum number of decimal places in numbers within an equation string
function getMaxDecimalPlaces(equation) {
    let maxDecimals = 0;

    const NUMBER_REGEX = /(\d+\.\d+|\d+)/g;
    const MATCHES = equation.match(NUMBER_REGEX); 

    if (!MATCHES) {
        return 0;
    }

    for (const NUMBER_STRING of MATCHES) {
        const DECIMAL_INDEX = NUMBER_STRING.indexOf('.');

        if (DECIMAL_INDEX !== -1) {
            const DECIMAL_PLACES = NUMBER_STRING.length - 1 - DECIMAL_INDEX;
            
            if (DECIMAL_PLACES > maxDecimals) {
                maxDecimals = DECIMAL_PLACES;
            }
        }
    }

    return maxDecimals;
}

function calculate() {
      let temp = OUTPUT.textContent + INPUT.value;
      const MAX_DECIMALS = getMaxDecimalPlaces(temp);
      const RESULT = Number(eval(temp.replace("^", "**").replace("×", "*").replace("÷", "/")));
      OUTPUT.textContent = MAX_DECIMALS > 0 ? RESULT.toFixed(MAX_DECIMALS) : RESULT;
      INPUT.value = "";
      flag = true;
}


function isNumber(value) {
  if (value === null || value === undefined || value === "") return false;
  if (typeof value === 'boolean') return false;

  const N = Number(value);
  return Number.isFinite(N);
}