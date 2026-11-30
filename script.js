function pluss(del_1, del_2) {
    return del_1 + del_2;
}

function minus(del_1, del_2) {
    return del_1 - del_2;
}

function multi(del_1, del_2) {
    return del_1 * del_2;
}

function dela(del_1, del_2) {
    if (del_2 === 0) {
        return "Error";
    }
    return del_1 / del_2;
}

function upphöjt(del_1, del_2) {
    return Math.pow(del_1, del_2);
}

function roten(tal) {
    if (tal < 0) {
        return "Error";
    }
    return Math.sqrt(tal);
}

function tillTal(text) {
    return parseFloat(text.replace(",", "."));
}

function tillText(tal) {
    return String(tal).replace(".", ",");
}

function calc(text) {
    let signs = ["+", "−", "×", "÷", "^"];

    for (let sign of signs) {
        let position = text.indexOf(sign, 1);

        if (position !== -1) {
            let del_1 = tillTal(text.slice(0, position));
            let del_2 = tillTal(text.slice(position + 1));

            if (sign === "+") {
                return tillText(pluss(del_1, del_2));
            }

            if (sign === "−") {
                return tillText(minus(del_1, del_2));
            }

            if (sign === "×") {
                return tillText(multi(del_1, del_2));
            }

            if (sign === "÷") {
                return tillText(dela(del_1, del_2));
            }

            if (sign === "^") {
                return tillText(upphöjt(del_1, del_2));
            }
        }
    }

    return text;
}

function Click(event) {
    let text = event.target.textContent;
    let display = document.getElementById("hela-miniräknare");

    if (text === "C") {
        display.textContent = "0";
    }
    else if (text === "=") {
        display.textContent = calc(display.textContent);
    }
    else if (text === "√x") {
        let svar = calc(display.textContent);
        display.textContent = tillText(roten(tillTal(svar)));
    }
    else if (text === "xʸ") {
        display.textContent += "^";
    }
    else if (display.textContent === "0" || display.textContent === "Error") {
        display.textContent = text;
    }
    else {
        display.textContent += text;
    }
}

function init() {
    let buttons = document.getElementsByTagName("button");

    for (let counter = 0; counter < buttons.length; counter++) {
        buttons[counter].addEventListener("click", Click);
    }
}

window.onload = init;
