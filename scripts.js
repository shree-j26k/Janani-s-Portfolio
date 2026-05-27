// 1. SIMPLE CALCULATOR LOGIC
function calculate(operation) {
    const num1 = parseFloat(document.getElementById('calcNum1').value);
    const num2 = parseFloat(document.getElementById('calcNum2').value);
    const resultElement = document.getElementById('calcResult');

    if (isNaN(num1) || !num2 && num2 !== 0) {
        resultElement.innerText = "Please enter both numbers.";
        return;
    }

    let result = 0;
    switch (operation) {
        case 'add': result = num1 + num2; break;
        case 'sub': result = num1 - num2; break;
        case 'mul': result = num1 * num2; break;
        case 'div': 
            if (num2 === 0) {
                resultElement.innerText = "Error (Cannot divide by 0)";
                return;
            }
            result = num1 / num2; 
            break;
    }
    resultElement.innerText = result % 1 === 0 ? result : result.toFixed(2);
}

// 2. BMI CHECKER LOGIC
function checkBMI() {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);
    const resultElement = document.getElementById('bmiResult');

    if (!weight || !heightCm) {
        resultElement.innerText = "Please input valid numerical parameters.";
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
    } else {
        category = "Overweight";
    }

    resultElement.innerHTML = `BMI: <strong>${bmi.toFixed(1)}</strong> (${category})`;
}

// 3. INCOME TAX CALCULATOR LOGIC (Standard Bracket)
function calculateTax() {
    const income = parseFloat(document.getElementById('annualIncome').value);
    const resultElement = document.getElementById('taxResult');

    if (isNaN(income) || income < 0) {
        resultElement.innerText = "Please input a valid positive income figure.";
        return;
    }

    let tax = 0;

  
    if (income <= 5000) {
        tax = 0;
    } else if (income <= 20000) {
        tax = (income - 5000) * 0.01;
    } else if (income <= 35000) {
        tax = 150 + (income - 20000) * 0.03;
    } else if (income <= 50000) {
        tax = 600 + (income - 35000) * 0.08;
    } else if (income <= 70000) {
        tax = 1800 + (income - 50000) * 0.13;
    } else {
        tax = 4400 + (income - 70000) * 0.21;
    }

    resultElement.innerHTML = `<strong>RM ${tax.toFixed(2)}</strong>`;
}


//4. UNIT CONVERTER LOGIC (Single Input Variant)

function convertUnit(conversionType) {
    const inputVal = parseFloat(document.getElementById('converterInput').value);
    const resultElement = document.getElementById('converterResult');

    if (isNaN(inputVal)) {
        resultElement.innerText = "Provide a valid number first.";
        return;
    }

    let convertedValue = 0;
    let unitLabel = "";

    switch (conversionType) {
        case 'cmToM':
            convertedValue = inputVal / 100;
            unitLabel = "m";
            break;
        case 'mToCm':
            convertedValue = inputVal * 100;
            unitLabel = "cm";
            break;
        case 'mToKm':
            convertedValue = inputVal / 1000;
            unitLabel = "km";
            break;
        case 'kmToM':
            convertedValue = inputVal * 1000;
            unitLabel = "m";
            break;
    }

    resultElement.innerHTML = `${convertedValue.toLocaleString()} ${unitLabel}`;
}