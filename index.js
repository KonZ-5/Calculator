const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let displayValue = "";
const operators = "+-×÷%"; // Daftar semua operator yang digunakan tombol

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        // Clear
        if (value === "C") {
            displayValue = "";
            updateDisplay();
            return;
        }

        // Backspace
        if (value === "<") {
            displayValue = displayValue.slice(0, -1);
            updateDisplay();
            return;
        }

        // Equals
        if (value === "=") {
            try {
                // Ganti simbol × dan ÷ dengan * dan / sebelum eval
                let expression = displayValue.replace(/×/g, "*");
                expression = expression.replace(/÷/g, "/");

                // Mencegah evaluasi string kosong
                if (expression === "") return; 

                const result = eval(expression);
                displayValue = result.toString();
                updateDisplay();
            } catch {
                display.value = "Error"; // Tampilkan Error di input
                displayValue = ""; // Reset nilai untuk input berikutnya
            }
            return;
        }

        // Operator
        if (operators.includes(value)) {
            if (displayValue === "") return; // Mencegah operator di awal
            const lastChar = displayValue.slice(-1);
            if (operators.includes(lastChar)) {
                // Jika karakter terakhir adalah operator, ganti dengan operator baru
                displayValue = displayValue.slice(0, -1) + value;
            } else {
                displayValue += value;
            }
            updateDisplay();
            return;
        }

        // Number/Default
        displayValue += value;
        updateDisplay();
    });
});

function updateDisplay() {
    // Asumsikan 'display' adalah elemen <input> yang menggunakan .value
    display.value = displayValue || "0";
}