const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("length-value");

lengthSlider.addEventListener("input", function() {
    lengthValue.textContent = lengthSlider.value;
});