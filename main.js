let copy = document.getElementById("copy");
let theme = document.getElementById("theme");
let themeIcon = theme.querySelector("i");

let result = document.getElementById("result");
let resultexp = document.getElementById("resultexp");

let memoryclear = document.getElementById("memoryclear");
let memoryrecall = document.getElementById("memoryrecall");
let memoryplus = document.getElementById("memoryplus");
let memoryminus = document.getElementById("memoryminus");

let openbracket = document.getElementById("openbracket");
let closebracket = document.getElementById("closebracket");

let clear = document.getElementById("clear");
let percentage = document.getElementById("percentage");
let backbracket = document.getElementById("backbracket");

let div = document.getElementById("div");
let mul = document.getElementById("mul");
let sub = document.getElementById("sub");
let add = document.getElementById("add");

let clearhis = document.getElementById("clearhis");
let equal = document.getElementById("equal");

let memory = 0;

let historyarr = JSON.parse(localStorage.getItem("History")) || [];

// Add values

function addvalue(value) {
  result.value += value;
  resultexp.textContent = "";
}

document.querySelectorAll(".numbersdiv button").forEach((btn) => {
  let value = btn.textContent.trim();

  if (value !== "AC" && value !== "⌫" && value !== "%") {
    btn.addEventListener("click", () => {
      addvalue(value);
    });
  }
});

// Clear

clear.addEventListener("click", () => {
  result.value = "";
  resultexp.textContent = "";
});

// Delete last character

function deletelast() {
  result.value = result.value.slice(0, -1);
}

backbracket.addEventListener("click", deletelast);

// Percentage

percentage.addEventListener("click", () => {
  if (result.value.trim() === "") {
    result.value = "Please enter a value";
    return;
  }

  let value = Number(result.value);

  if (isNaN(value)) {
    result.value = "Invalid value";
    return;
  }

  result.value = value / 100;
});

// Operators

div.addEventListener("click", () => {
  addvalue("/");
});

mul.addEventListener("click", () => {
  addvalue("*");
});

sub.addEventListener("click", () => {
  addvalue("-");
});

add.addEventListener("click", () => {
  addvalue("+");
});

// Equal

equal.addEventListener("click", () => {
  let value = result.value;

  if (value.trim() === "") {
    result.value = "Please enter a number";
    return;
  }

  try {
    let expression = value.replaceAll("^", "**");

    let answer = Function('"use strict"; return (' + expression + ")")();

    if (!Number.isFinite(answer)) {
      result.value = "Cannot divide by zero";
      return;
    }

    result.value = answer;

    resultexp.textContent = value
      .replaceAll("^", "**")
      .replaceAll("*", "×")
      .replaceAll("/", "÷");

    historyadd(value, answer);
  } catch (error) {
    result.value = "Invalid Expression";
  }
});

// Brackets

openbracket.addEventListener("click", () => {
  addvalue("(");
});

closebracket.addEventListener("click", () => {
  addvalue(")");
});

// Memory functions

memoryclear.addEventListener("click", () => {
  memory = 0;
  resultexp.textContent = "Memory Cleared.";
});

memoryrecall.addEventListener("click", () => {
  result.value = memory;
  resultexp.textContent = "Memory : " + memory;
});

memoryplus.addEventListener("click", () => {
  if (result.value.trim() === "" || isNaN(Number(result.value))) {
    return;
  }

  memory += Number(result.value);
  resultexp.textContent = "Memory : " + memory;
});

memoryminus.addEventListener("click", () => {
  if (result.value.trim() === "" || isNaN(Number(result.value))) {
    return;
  }

  memory -= Number(result.value);
  resultexp.textContent = "Memory : " + memory;
});

// Scientific calculator

document.querySelectorAll("[data-scientific]").forEach((btn) => {
  btn.addEventListener("click", () => {
    let type = btn.dataset.scientific;

    scientificfunc(type);
  });
});

function scientificfunc(type) {
  if (result.value.trim() === "") {
    result.value = "Please enter a value";
    return;
  }

  let value = Number(result.value);
  let ans;

  if (isNaN(value)) {
    result.value = "Invalid value";
    return;
  }

  if (type === "sin") {
    ans = Math.sin((value * Math.PI) / 180);
  } else if (type === "cos") {
    ans = Math.cos((value * Math.PI) / 180);
  } else if (type === "tan") {
    ans = Math.tan((value * Math.PI) / 180);
  } else if (type === "sqrt") {
    ans = Math.sqrt(value);
  } else if (type === "square") {
    ans = value * value;
  } else if (type === "log") {
    ans = Math.log10(value);
  } else if (type === "ln") {
    ans = Math.log(value);
  } else if (type === "power") {
    result.value += "^";
    resultexp.textContent = "Enter power value before calculating";
    return;
  }

  if (!Number.isFinite(ans)) {
    result.value = "Invalid calculation";
    return;
  }

  result.value = ans;

  resultexp.textContent = type + "(" + value + ")";

  historyadd(type + "(" + value + ")", ans);
}

// History

function historyadd(exp, ans) {
  historyarr.unshift({
    expression: exp,
    answer: ans,
  });

  historyarr = historyarr.slice(0, 20);

  localStorage.setItem("History", JSON.stringify(historyarr));

  showhistory();
}

function showhistory() {
  let historyaddingdiv = document.getElementById("historyaddingdiv");

  historyaddingdiv.innerHTML = "";

  if (historyarr.length === 0) {
    historyaddingdiv.innerHTML = `
            <div class="empty-history">
                <i class="ri-history-line"></i>
                <p>No calculation yet</p>
                <small>Your calculations will appear here.</small>
            </div>
        `;

    return;
  }

  historyarr.forEach((item) => {
    let div = document.createElement("div");

    div.innerHTML = `
            <span>${item.expression}</span>
            <span class="d-block fw-bold mt-2">= ${item.answer}</span>
        `;

    div.addEventListener("click", () => {
      result.value = item.answer;
      resultexp.textContent = item.expression;
    });

    historyaddingdiv.append(div);
  });
}

// Clear history

clearhis.addEventListener("click", () => {
  historyarr = [];

  localStorage.removeItem("History");

  showhistory();
});

// Keyboard support

document.addEventListener("keydown", (e) => {
  let key = e.key;

  if (key >= "0" && key <= "9") {
    addvalue(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    addvalue(key);
  } else if (key === ".") {
    addvalue(key);
  } else if (key === "(" || key === ")") {
    addvalue(key);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    equal.click();
  } else if (key === "Backspace") {
    deletelast();
  } else if (key === "Escape") {
    clear.click();
  }
});

// Copy result

copy.addEventListener("click", async () => {
  if (result.value.trim() === "") {
    return;
  }

  try {
    await navigator.clipboard.writeText(result.value);

    let copyIcon = copy.querySelector("i");

    copyIcon.classList.replace("ri-file-copy-line", "ri-check-line");

    setTimeout(() => {
      copyIcon.classList.replace("ri-check-line", "ri-file-copy-line");
    }, 2000);
  } catch (error) {
    resultexp.textContent = "Unable to copy result";
  }
});

// Theme toggle - FIXED

theme.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.classList.replace("ri-moon-line", "ri-sun-line");
  } else {
    themeIcon.classList.replace("ri-sun-line", "ri-moon-line");
  }
});

// Initial history display

showhistory();
