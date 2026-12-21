
const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const cardScreen = document.getElementById("cardScreen");

let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  // Open the envelope flap
  envelope.classList.add("open");

  // Wait for the envelope animation
  setTimeout(() => {
    envelopeScreen.classList.add("hidden");

    setTimeout(() => {
      cardScreen.classList.remove("hidden");
    }, 400);

  }, 700);
});
