const display = document.getElementById('display');

function appendValue(value) {
    if (display.value === '0' && !isNaN(value)) {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '0';
}

function backspace() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

function calculate() {
    try {
        let result = eval(display.value);
        
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(8));
        }
        
        display.value = result;
    } catch (error) {
        display.value = 'Erro';
        setTimeout(clearDisplay, 1500);
    }
}
