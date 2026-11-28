const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate-password");
const passwordBox = document.getElementById("password-box");

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const symbols = "!@#$%^&*.,"

let generatedPassword = ""

lengthSlider.addEventListener("input", function() {
    lengthValue.textContent = lengthSlider.value;
});

generateButton.addEventListener("click", function() {
    generatedPassword = "";
    for(let i=0; i<10; i++) {
        const randomIndex = Math.floor(Math.random()* lowercase.length);
        const randomChar = lowercase[randomIndex];
        generatedPassword += randomChar;
    }
    passwordBox.value=generatedPassword;
});

