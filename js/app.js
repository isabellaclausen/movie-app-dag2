"use strict";

console.log("Klik-tæller starter...");

let counter = document.querySelector("#counter");
const clickButton = document.querySelector("#click-button");
const minusButton = document.querySelector("#minus-btn");
const resetButton = document.querySelector("#reset-button");

let count = 0;

/* -------- FUNKTIONER -------- */
function increaseCount() {
  count = count + 1;
  counter.textContent = count;

  if (count > 10) {
    counter.style.color = "green";
  } else {
    counter.style.color = "#ffd700";
  }
  if (count === 10) {
    alert("Du har ramt 10 klik!");
  }
}

function decreaseCount() {
  if (count > 0) {
    count = count - 1;
    counter.textContent = count;
  }
}

function resetCount() {
  count = 0;
  counter.textContent = count;
  counter.style.color = "#ffd700";
}

clickButton.addEventListener("click", increaseCount);

minusButton.addEventListener("click", decreaseCount);

resetButton.addEventListener("click", resetCount);

// Kort opsamling: Hvorfor er det smart?
// Din kode bliver lettere at læse, fordi hver funktion har ét tydeligt ansvar.
// Du undgår gentagelser, når op/ned/reset følger samme mønster.
// Det bliver nemmere at fejlfinde, fordi du kan teste én funktion ad gangen.
// Du er tættere på den struktur, vi bruger i større apps senere i forløbet.
