const mygtukas = document.getElementById("mygtukas");
const skaicius_zodinis = document.getElementById("skaicius");
const laimejoBlokas = document.getElementById("atspejo");
const visaInfo = document.getElementById("foto-ir-info");
const restart_mygtukas = document.getElementById("zaisti-is-naujo");
const neatspejo = document.getElementById("neatspejo");
const didesnisMazesnis = document.getElementById("didesnis-mazesnis");
const pavykimas = document.getElementById("pavyko");
const body = document.body;

let randomSkaicius = Math.floor(Math.random() * 100) + 1;
let bandymai = 0;
mygtukas.addEventListener("click", function () {
  body.classList.remove("page-feedback");
  void body.offsetWidth; // leidžia animacijai kartotis
  body.classList.add("page-feedback");
  const skaicius = parseFloat(skaicius_zodinis.value);
  if (isNaN(skaicius)) {
    alert("Prašome įvesti skaičių!");
    return;
  }
  bandymai++;
  if (skaicius === randomSkaicius) {
    visaInfo.style.display = "none";
    laimejoBlokas.style.display = "block";
    if (bandymai > 9) {
      pavykimas.textContent = `${bandymai} kartų`;
    } else {
      pavykimas.textContent = `${bandymai} karto`;
    }
  } else {
    neatspejo.style.display = "block";
    neatspejo.style.display = "flex";
    if (skaicius > randomSkaicius) {
      didesnisMazesnis.textContent = "Mažesnį";
    } else {
      didesnisMazesnis.textContent = "Didesnį";
    }
  }
});
restart_mygtukas.addEventListener("click", function () {
  randomSkaicius = Math.floor(Math.random() * 100) + 1;
  skaicius_zodinis.value = "";
  visaInfo.style.display = "block";
  laimejoBlokas.style.display = "none";
  visaInfo.style.display = "flex";
  neatspejo.style.display = "none";
});
