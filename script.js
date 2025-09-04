// Assuming 'fromUnit', 'toUnit', 'amountInput', 'resultDisplay' are your DOM elements
function convertMass() {
    const amount = parseFloat(amountInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;
    let result = 0;

    if (isNaN(amount)) {
        resultDisplay.textContent = "Please enter a valid number.";
        return;
    }

    if (from === "kilograms" && to === "grams") {
        result = amount * 1000;
    } else if (from === "grams" && to === "kilograms") {
        result = amount / 1000;
    }
    // Add more conversion conditions for other units

    resultDisplay.textContent = result.toFixed(2); // Display with 2 decimal places
}

convertButton.addEventListener("click", convertMass);









