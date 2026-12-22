function calculate(operator) {
  const first = document.getElementById("num1").value;
  const second = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(first);
  const b = Number(second);
  let result;

  if (operator === "+") result = a + b;
  else if (operator === "-") result = a - b;
  else if (operator === "*") result = a * b;
  else if (b === 0) {
    output.textContent = "Cannot divide by zero.";
    return;
  } else result = a / b;

  // toFixed + Number hides rounding errors such as 0.1 + 0.2
  output.textContent = "Result: " + Number(result.toFixed(10));
}
