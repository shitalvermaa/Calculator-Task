let result = document.getElementById("result");

function press(value) {
    result.value += value;
}

function Allclear() {
    result.value = "";
}

function backspace() {
    result.value = result.value.slice(0, -1);
}

function EqualsTo() {
    try {
        result.value = eval(result.value);
    } catch (error) {
        result.value = "Error";
    }
}