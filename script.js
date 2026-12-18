document.getElementById("year").textContent = new Date().getFullYear();

const viewer = document.querySelector(".image-viewer");
const viewerImage = viewer.querySelector("img");
document.querySelectorAll(".project-image").forEach(button => {
  button.addEventListener("click", () => {
    viewerImage.src = button.dataset.full;
    viewerImage.alt = button.querySelector("img").alt;
    viewer.showModal();
  });
});
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => {
  if (event.target === viewer) viewer.close();
});

// One phone-speaker playback session. Preserve the mismatched and extra alerts.
const trials = [
  ["Door knock"], ["Doorbell"], ["Phone ringing"], ["Alarm clock"],
  ["Clapping"], ["Glass breaking"], ["Baby crying"], ["Smoke alarm", "Fire alarm"],
  ["Dog barking"], ["Cat meowing", "Cat meowing + 2 baby crying alerts"], ["Siren"]
];
const controls = document.querySelector(".trials .controls");
const [source, detected] = document.querySelectorAll(".reading strong");
let trial = 0;
controls.hidden = false;
controls.querySelectorAll("button").forEach((button, index) => {
  button.addEventListener("click", () => {
    trial = (trial + (index ? 1 : -1) + trials.length) % trials.length;
    const [sound, result = sound] = trials[trial];
    source.textContent = sound;
    detected.textContent = result;
    controls.querySelector("output").textContent =
      String(trial + 1).padStart(2, "0") + " / " + trials.length;
  });
});
