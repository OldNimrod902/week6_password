const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");
const generateButton = document.getElementById("generate-password");
const passwordBox = document.getElementById("password-box");
const copyButton = document.getElementById("copy-button");
const minusButton = document.getElementById("minus-length");
const plusButton = document.getElementById("plus-length");

const lower_checkbox = document.getElementById("lower");
const upper_checkbox = document.getElementById("upper");
const number_checkbox = document.getElementById("number");
const symbol_checkbox = document.getElementById("special-char");
const similar_checkbox = document.getElementById("similar");

const fantasy_wordAmountSlider = document.getElementById("fantasy-word-amount");
const fantasy_wordAmountValue = document.getElementById("fantasy-word-amount-value");
const fantasy_generateButton = document.getElementById("generate-fantasy-password");
const fantasy_passwordBox = document.getElementById("fantasy-password-box");
const fantasy_copyButton = document.getElementById("fantasy-copy-button");

const fantasy_checkbox_symbol = document.getElementById("fantasy-include-symbol");
const fantasy_checkbox_number = document.getElementById("fantasy-include-number");
const fantasy_checkbox_capitalisation = document.getElementById("fantasy-capitalisation");
const fantasy_separator_selection = document.getElementById("fantasy_separator");

const bulk_amount = document.getElementById("bulk-amount");
const bulk_generateButton = document.getElementById("bulk-generate");
const bulk_copy = document.getElementById("bulk-copy");
const bulk_results = document.getElementById("bulk-results");
const bulk_txt_export = document.getElementById("bulk-txt");

const strength_input = document.getElementById("strength-tester-input");
const strength_result = document.getElementById("strength-tester-result");
const strength_bar = document.getElementById("strength-bar-colored-part");

const lowercase = "abcdefghijkmnopqrstuvwxyz";
const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const symbols = "!@#$%^&*.,[]{}()<>?";
const numbers = "23456789";
const similar = "0O1Il"
const fantasy_wordlist = [
    "fantasy",
    "dragon",
    "sword",
    "poobert",
    "magic",
    "mythology",
    "dream",
    "fable",
    "mystery",
    "tale",
    "castle",
    "wizard",
    "legend",
    "lore",
    "book",
    "rolepay",
    "strange",
    "stories",
    "hope",
    "cosplay",
    "villian",
    "fiction",
    "imaginary",
    "fairytale",
    "wish",
    "dreamer",
    "superhero",
    "epic",
    "fun",
    "nightmare",
    "scifi",
    "mind",
    "mindforming",
    "comic-book",
    "mmorpg",
    "zelda",
    "witchcraft",
    "potter"
];

const commonPasswordList = [
    "123456",
    "12345678",
    "0000",
    "1234",
    "000000",
    "00000000",
    "password",
    'Password',
    "password123",
    "Password123",
    "admin",
    "qwerty",
    "qwertyui",
    "123456789",
    "12345",
    "Aa123456",
    "1111",
    "112233",
    "P@ssw0rd",
    "test"
]

let usableChars = "";
let generatedPassword = "";
let fantasySeparator = "_";

function createPassword() {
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
        usableChars += symbols;
    }
    if(similar_checkbox.checked) {
        usableChars += similar;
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
    return generatedPassword;
}

strength_input.addEventListener("input", function() {
    let score = 0;
    let password = strength_input.value;
    const regex = /[!@#$%^&*()\-+={}[\]:;"'<>,.?\/|\\]/;

    if(password.length >= 8) {
        score++;
    }
    if(password.length >= 12) {
        score++;
    }
    if(/[a-z]/.test(password)) {
        score++;
    }
    if(/[A-Z]/.test(password)) {
        score++;
    }
    if(/[0-9]/.test(password)) {
        score++;
    }
    if(regex.test(password)) {
        score += 2;
    }
    if(score <=2) {
        strength_result.textContent = "Weak";
    }
    else if(score <=4) {
        strength_result.textContent = "Medium";
    }
    else if(score <=6) {
        strength_result.textContent = "Strong";
    }
    else {
        strength_result.textContent = "Very strong";
    }
    strength_bar.style.width = (score / 7 * 100) + "%";
    if(commonPasswordList.includes(password)) {
        strength_result.textContent = "trivial";
        strength_bar.style.width = "10%";
    }
});

bulk_generateButton.addEventListener("click", function() {
    bulk_results.innerHTML = "";
    const amount = Number(bulk_amount.value);
    const p = document.createElement("p");

    for(let i=0; i<amount; i++) {
        if(i >0) {
            p.appendChild(document.createElement("br"));
        }
        p.appendChild(document.createTextNode(createPassword()));
    }
    bulk_results.appendChild(p);
});

bulk_copy.addEventListener("click", function() {
    navigator.clipboard.writeText(bulk_results.innerText);

    bulk_copy.textContent = "Copied all to clipboard";
    setTimeout(function() {
        bulk_copy.textContent = "Copy all"
    }, 1500)
});

bulk_txt_export.addEventListener("click", function() {
    let text = bulk_results.innerText;
    const file = new Blob([text], {type: "text/plain"});
    const url = URL.createObjectURL(file);
    const date = new Date();

    const link = document.createElement("a");
    link.href = url;
    link.download = "exported_passwords_"+ date.getFullYear() + "_" + (date.getMonth()+1)+ "_" + date.getDate() + "-" + date.getHours() + "_" + date.getMinutes() +".txt";

    link.click();

    URL.revokeObjectURL(url);
});

lengthSlider.addEventListener("input", function() {
    lengthValue.textContent = lengthSlider.value;
});

minusButton.addEventListener("click", function() {
    lengthSlider.value -= 1;
    lengthValue.textContent = lengthSlider.value;
});

plusButton.addEventListener("click", function() {
    lengthSlider.value = Number(lengthSlider.value) + 1;
    lengthValue.textContent = lengthSlider.value;
});

fantasy_wordAmountSlider.addEventListener("input", function() {
    fantasy_wordAmountValue.textContent = fantasy_wordAmountSlider.value;
});

fantasy_separator_selection.addEventListener("change", function() {
    if(fantasy_separator_selection.value === "dash") {
        fantasySeparator = "-";
    }
    else if(fantasy_separator_selection.value === "underline") {
        fantasySeparator = "_";
    }
    else if(fantasy_separator_selection.value === "dots") {
        fantasySeparator = ".";
    }
})

generateButton.addEventListener("click", function() {
    passwordBox.value=createPassword();
});

fantasy_generateButton.addEventListener("click", function() {
    generatedPassword = "";
    let word = "";
    word = fantasy_wordlist[Math.floor(Math.random()* fantasy_wordlist.length)];
    if(fantasy_checkbox_capitalisation.checked) {
        word = word.charAt(0).toUpperCase() + word.slice(1);
    }
    generatedPassword += word;

    for(let i=0; i<fantasy_wordAmountSlider.value-1; i++) {
        if(fantasy_checkbox_number.checked) {
            generatedPassword += Math.floor(Math.random() * 10);
        }        
        if(fantasy_checkbox_symbol.checked) {
            generatedPassword += symbols[Math.floor(Math.random()* symbols.length)];
        }
        generatedPassword += fantasySeparator;

        word = fantasy_wordlist[Math.floor(Math.random()* fantasy_wordlist.length)];
        if(fantasy_checkbox_capitalisation.checked) {
            word = word.charAt(0).toUpperCase() + word.slice(1);
        }
        generatedPassword += word;
    }
    if(fantasy_checkbox_number.checked) {
        generatedPassword += Math.floor(Math.random() * 10);
    }
    word = fantasy_wordlist[Math.floor(Math.random()* fantasy_wordlist.length)];
        
    if(fantasy_checkbox_symbol.checked) {
        generatedPassword += symbols[Math.floor(Math.random()* symbols.length)];
    }
    fantasy_passwordBox.value=generatedPassword;
})

copyButton.addEventListener("click", function() {
    passwordBox.select();
    navigator.clipboard.writeText(passwordBox.value);

    copyButton.textContent = "Copied to clipboard";
    setTimeout(function() {
        copyButton.textContent = "Copy"
    }, 1500)
});

fantasy_copyButton.addEventListener("click", function() {
    fantasy_passwordBox.select();
    navigator.clipboard.writeText(fantasy_passwordBox.value);

    fantasy_copyButton.textContent = "Copied to clipboard";
    setTimeout(function() {
        fantasy_copyButton.textContent = "Copy"
    }, 1500)
});