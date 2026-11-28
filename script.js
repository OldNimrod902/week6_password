const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate-password");
const passwordBox = document.getElementById("password-box");
const copyButton = document.getElementById("copy-button");

const lower_checkbox = document.getElementById("lower");
const upper_checkbox = document.getElementById("upper");
const number_checkbox = document.getElementById("number");
const symbol_checkbox = document.getElementById("special-char");

const fantasy_wordAmountSlider = document.getElementById("fantasy-word-amount");
const fantasy_wordAmountValue = document.getElementById("fantasy-word-amount-value");
const fantasy_generateButton = document.getElementById("generate-fantasy-password");
const fantasy_passwordBox = document.getElementById("fantasy-password-box");
const fantasy_copyButton = document.getElementById("fantasy-copy-button");

const fantasy_checkbox_symbol = document.getElementById("fantasy-include-symbol");
const fantasy_checkbox_number = document.getElementById("fantasy-include-number");
const fantasy_checkbox_capitalisation = document.getElementById("fantasy-capitalisation");

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const symbols = "!@#$%^&*.,"
const numbers = "0123456789"

let usableChars = "";

let generatedPassword = ""

lengthSlider.addEventListener("input", function() {
    lengthValue.textContent = lengthSlider.value;
});

generateButton.addEventListener("click", function() {
    generatedPassword = "";
    usableChars = "";
    if(lower_checkbox.checked) {
        usableChars += lowercase;
    }
    if(upper_checkbox.checked) {
        usableChars += uppercase;
    }
    if(number_checkbox.checked) {
        usableChars += numbers;
    }
    if(symbol_checkbox.checked) {
        usableChars += symbols
    }
    if(usableChars.length === 0) {
        passwordBox.value="Select at least a single option!";
        return;
    }
    for(let i=0; i<lengthSlider.value; i++) {
        const randomIndex = Math.floor(Math.random()* usableChars.length);
        const randomChar = usableChars[randomIndex];
        generatedPassword += randomChar;
    }
    passwordBox.value=generatedPassword;
});

copyButton.addEventListener("click", function() {
    passwordBox.select();
    navigator.clipboard.writeText(passwordBox.value);

    copyButton.textContent = "Copied to clipboard";
    setTimeout(function() {
        copyButton.textContent = "Copy"
    }, 1500)
});