let journeyLog = [];

/* =========================
START
========================= */
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const sendBtn = document.getElementById("sendBtn");

/* OUI → écran calendrier */
yesBtn.addEventListener("click", () => {
  screen1.classList.add("hidden");
  screen2.classList.remove("hidden");
});

/* NON qui fuit */
noBtn.addEventListener("mouseenter", () => {

  const card = document.querySelector(".card");

  const maxX = card.offsetWidth - noBtn.offsetWidth - 20;
  const maxY = card.offsetHeight - noBtn.offsetHeight - 20;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

/* =========================
ENVOI FORMULAIRE
========================= */
sendBtn.addEventListener("click", () => {

  const date1 = document.getElementById("date1").value;
  const date2 = document.getElementById("date2").value;
  const date3 = document.getElementById("date3").value;

  if (!date1 || !date2 || !date3) {
    alert("⚠️ Merci de proposer 3 dates.");
    return;
  }

  const formData = new FormData();

  formData.append(
    "message",
    `Mission complémentaire Pierre

Date 1 : ${date1}
Date 2 : ${date2}
Date 3 : ${date3}`
  );

  fetch("https://formspree.io/f/mjgqbppp", {
    method: "POST",
    body: formData
  });

  alert("💌 Dates bien envoyées !");
});