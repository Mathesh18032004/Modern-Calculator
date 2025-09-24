// Build calculator buttons dynamically using DOM
const buttonsContainer = document.getElementById("buttons");
const display = document.getElementById("display");

const buttons = [
  "MC", "M+", "M-", "C",
  "7", "8", "9", "/",
  "4", "5", "6", "*",
  "1", "2", "3", "-",
  "0", ".", "%", "+",
  "(", ")", "=", 
];

buttons.forEach(btnText => {
  const button = document.createElement("button");
  button.textContent = btnText;

  if (["+", "-", "*", "/", "%", "(", ")"].includes(btnText)) button.classList.add("operator");
  if (["MC", "M+", "M-"].includes(btnText)) button.classList.add("memory");
  if (btnText === "C") button.classList.add("clear");
  if (btnText === "=") button.classList.add("equal");

  button.addEventListener("click", () => handleClick(btnText));
  buttonsContainer.appendChild(button);
});

let memory = 0;

function handleClick(value) {
  if (value === "C") {
    display.value = "";
    return;
  }

  if (value === "=") {
    try {
      display.value = eval(display.value);
    } catch {
      alert("Invalid expression!");
      display.value = "";
    }
    return;
  }

  if (value === "M+") {
    memory += Number(display.value || 0);
    return;
  }

  if (value === "M-") {
    memory -= Number(display.value || 0);
    return;
  }

  if (value === "MC") {
    memory = 0;
    return;
  }

  // Prevent non-number characters from being entered directly
  if (isNaN(value) && !["+", "-", "*", "/", "%", ".", "(", ")", "="].includes(value)) {
    alert("Only numbers are allowed!");
    return;
  }

  display.value += value;
}
