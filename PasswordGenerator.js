//fetch the all html value in js
//custom attribute 
/*const inputSlider = document.querySelector("#data-lengthSlider");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const PasswordDisplay = document.querySelector("[data-PasswordDisplay]");
const copy = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
//IDName
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numberCheck =   document.querySelector("#numbercase");
const symbolCheck =   document.querySelector("#symbolcase");

const indicator =   document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateBtn");
const allCheckBox = document.querySelector("input[type=checkbox]");
const symbols    =  '~`!@#$%^&*()_-+={[}]:;"|\<,>.?/';
let password ="";
let passwordLength = 10;  //byDefault
let checkCount = 0;
handleSlider();
//set strength circle color grey

console.log("hello");
//set passwordlength --> handleslider-->to reflect the value in UI
function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
}

//set the color of Indicator
function setIndicator(color) {
    indicator.style.backgroundColor = color;
    //indicator.style.shadow = color;
}

//get the random integer
function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}
//get number
function generateRndNumber() {
    return getRndInteger(0,9);
}
//use the asicc value of the char a-z a=97 z = 123
function generateLowerCase() {
    return String.fromCharCode(getRndInteger(97,123));
}
// A-Z
function generateUpperCase() {
    return String.fromCharCode(getRndInteger(65,91));
}
// get a symbol 
function generateSymbol() {
    const rndNum = getRndInteger(0,symbols.length);
    return symbols.charAt(rndNum);
}
console.log("hello world");
//caculate the checkbox strength of color that when green ,red, grey
function calcStrength() {

    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if(uppercaseCheck.checked) hasUpper = true;
    if(lowercaseCheck.checked) hasLower = true;
    if(numberCheck.checked) hasNum = true;
    if(symbolCheck.checked) hasSym = true;

    //condition when circle chnge color
    if(hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8)
    {
        setIndicator("#0f0");
    }
    else if( (hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >=6)
    {
        setIndicator("#ff0");
    }
    else{
        setIndicator("#f00");
    }
}
console.log("hello js ");
//copy content of the button
async function copyContent() {
 try {    
   await navigator.clipboard.writeText(PasswordDisplay.value);
    copyMsg.innerText = "copied";
 }
 catch(e) {
    copyMsg.innerText = "failed";
 }  
 //to make copy wala span visible
 copyMsg.classList.add("active");

 //set time to copied
 setTimeout(  () => {
    copyMsg.classList.remove("active");
 }, 2000);

}
console.log("hello checkbox");
//shuffle function 
//Fisher yeat method
function shufflePassword(array) {
    for(let i=array.length-1; i>0; i--) {
        const j = Math.floor(Math.random() * ( i + 1 ));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
     }
     let str = "";
     array.forEach((el) => (str += el));
     return str;
}
console.log("hello world shuffle");
//handlecheckbox

function handleCheckBox() {
    checkCount =0;
    allCheckBox.forEach( (checkbox) => {
        if(checkbox.checked)
            checkCount++;
    });
    //special condition
    if(passwordLength < checkCount) {
        passwordLength=checkCount;
        handleSlider();
    }

allCheckBox.forEach( (checkbox) => {
    checkbox.addEventListener('change',  handleCheckBox);
}) 
}
console.log("hello world checkbox" ); 

//use to the eventlistener on the slider,copybtn
inputSlider.addEventListener('input' , (e) => {
    passwordLength = e.target.value;
    handleSlider();
})
console.log("hello world checkbox1" ); 
copy.addEventListener('click', () => {
    if(PasswordDisplay.value)
        copyContent();
})
console.log("hello world checkbox2" ); 

generateBtn.addEventListener('click', () => {
    //none of the checkbox select
    if(checkCount <= 0) return;

    //cornercase
    if(passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
    console.log("hello world checkbox30" ); 
    //lets start to find new password to remove old password
    password = "";

    let funArr = [];

    if(uppercaseCheck.checked)
        funArr.push(generateUpperCase);

    if(lowercaseCheck.checked)
        funArr.push(generateLowerCase);

    if(numberCheck.checked)
        funArr.push(generateRndNumber);

    if(symbolCheck.checked)
        funArr.push(generateSymbol);

    //compulsort addition
       // 4 checkboxes
    for(let i=0; i<funArr.length; i++) {
        password += funArr[i]();
    }
  //remaining addition
  for(let i=0; i<passwordLength-funArr.length; i++) {
    let randomIndex = getRndInteger(0, funArr.length);
    password += funArr[randomIndex]();
  }
  console.log("hello world10");
  //shuffle the password
  password = shufflePassword(Array.from(password));
  console.log("hello world20");
  //show in UI
  PasswordDisplay.value = password;
  //caculate the strength
  calcStrength();
  console.log("hello world30");

});    */
//fetch the all html value in js
const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthDisplay]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateBtn");
const allCheckBox = document.querySelectorAll("input[type=checkbox");
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

// set password length and input slider background
function handleSlider() {
  inputSlider.value = passwordLength;
  lengthDisplay.innerText = passwordLength;
  const min = inputSlider.min;
  const max = inputSlider.max;
  //slider color chnge when we have move to the tumb
  inputSlider.style.backgroundSize =
   (  (passwordLength - min)*100/(max - min)) + "% 100%"
}
//get the style to the circle green,red ,grey
function setIndicator(color) {
  indicator.style.backgroundColor = color;
  //shadow in circle
  indicator.style.boxShadow = `0px 0px 12px 1px ${color}`;
}

let password = "";
let checkCount = 0;
let passwordLength = 10;
uppercaseCheck.checked = true;
setIndicator("#ccc");
handleSlider();

// handle input event on range slider
inputSlider.addEventListener("input", (e) => {
  passwordLength = e.target.value;
  // console.log("value", passwordLength);
  handleSlider();
});

// handle check-count and password-length (password-length >= check-count)

[...allCheckBox].forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    checkCount = 0;
    [...allCheckBox].forEach((check) => {
      if (check.checked) checkCount += 1;
    });
    if (passwordLength < checkCount) {
      passwordLength = checkCount;
      handleSlider();
    }
  });
});

// genarate any random no. b/w min and max
function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// generates any number b/w 0 - 9
function generateRandomNumber() {
  return getRndInteger(0, 10);
}

// generates any lowercase digit b/w a - z
function generateLowerCase() {
  return String.fromCharCode(getRndInteger(97, 123));
}

// generates any uppercase digit b/w A - Z
function generateUpperCase() {
  return String.fromCharCode(getRndInteger(65, 91));
}

//generates any symbols
function generateSymbol() {
  const symbolArr = Array.from(symbols);
  const randIndx = getRndInteger(0, symbolArr.length);
  return symbolArr[randIndx];
}

// console.log("Number: ", generateRandomNumber());
// console.log("Lowercase: ", generateLowerCase());
// console.log("Uppercase: ", generateUpperCase());
// console.log("Symbols: ", generateSymbol());

// Shuffle the array randomly - Fisher Yates Method -->to chnge the position of the char 
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    //random j findout using random function
    const j = Math.floor(Math.random() * (i + 1));
    //swap the j and i
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  //after shuffeling return the array in string fromusing loop
  let str = "";
  array.forEach((el) => (str += el));
  return str;
}

// Handle generate password
generateBtn.addEventListener("click", () => {
  // none of the checkboxes are selected
  if (checkCount <= 0) return;
  // password-length should be >= selected no. of checkbox
  if (passwordLength < checkCount) {
    passwordLength = checkCount;
    handleSlider();
  }
  // remove the previous password
  if (password.length) password = "";

  // add selected checkbox functions to an array
  let funcArr = [];

  if (uppercaseCheck.checked) 
    funcArr.push(generateUpperCase);

  if (lowercaseCheck.checked) 
    funcArr.push(generateLowerCase);

  if (numbersCheck.checked) 
    funcArr.push(generateRandomNumber);

  if (symbolsCheck.checked)
    funcArr.push(generateSymbol);

//complusary adding 
  for (let i = 0; i < funcArr.length; i++) {
    password += funcArr[i]();
  }

  //remaining addition
  for (let i = 0; i < passwordLength - funcArr.length; i++) {
    let randIndx = getRndInteger(0, funcArr.length);
    password += funcArr[randIndx]();
  }

  //shuffle the password
  password = shuffleArray(Array.from(password));
  passwordDisplay.value = password;
  calcStrength();

  // console.log("Password: ", password);
  // console.log("Password Length: ", password.length);
});

//copied button use the promise 
async function copyContent() {
  try {
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.innerText = "Copied";
  } catch (err) {
    copyMsg.innerText = "Failed";
  }
  copyMsg.classList.add("active");
  //set the timer of copied show 2s
  setTimeout(() => {
    copyMsg.classList.remove("active");
  }, 2000);
}

copyBtn.addEventListener("click", () => {
  if (passwordDisplay.value) copyContent();
});

//alculate the strength fo the color when the color is green red grey
function calcStrength() {
  let hasUpper = false;
  let hasLower = false;
  let hasNum = false;
  let hasSym = false;
  if (uppercaseCheck.checked) hasUpper = true;
  if (lowercaseCheck.checked) hasLower = true;
  if (numbersCheck.checked) hasNum = true;
  if (symbolsCheck.checked) hasSym = true;

  if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
    setIndicator("#0f0");
  } else if (
    (hasLower || hasUpper) &&
    (hasNum || hasSym) &&
    passwordLength >= 6
  ) {
    setIndicator("#ff0");
  } else {
    setIndicator("#f00");
  }
}




