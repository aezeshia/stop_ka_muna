const lightMap = {
  red: {
    image: "assets/red-stoplight.svg",
    alt: "Red stoplight signal",
    text: "STOP",
    className: "stop",
    description: "Red light is active. Vehicles must stop.",
    mode: "Stop Mode",
    action: "Wait for green signal"
  },
  yellow: {
    image: "assets/yellow-stoplight.svg",
    alt: "Yellow stoplight signal",
    text: "READY",
    className: "ready",
    description: "Yellow light is active. Prepare and stay alert.",
    mode: "Ready Mode",
    action: "Slow down and prepare"
  },
  green: {
    image: "assets/green-stoplight.svg",
    alt: "Green stoplight signal",
    text: "GO",
    className: "go",
    description: "Green light is active. Vehicles may proceed.",
    mode: "Go Mode",
    action: "Move forward safely"
  }
};

function setLight(color) {
  const selectedLight = lightMap[color];
  const imageElement = document.getElementById("myImage");
  const statusElement = document.getElementById("statusText");
  const descriptionElement = document.getElementById("statusDescription");
  const modeElement = document.getElementById("insightMode");
  const actionElement = document.getElementById("insightAction");

  document.getElementById("myImage").src = selectedLight.image;
  imageElement.alt = selectedLight.alt;
  statusElement.textContent = selectedLight.text;
  statusElement.className = `status-value ${selectedLight.className}`;
  descriptionElement.textContent = selectedLight.description;
  modeElement.textContent = selectedLight.mode;
  actionElement.textContent = selectedLight.action;
}

window.addEventListener("load", () => {
  const loaderScreen = document.getElementById("loaderScreen");

  setTimeout(() => {
    loaderScreen.classList.add("hidden");
  }, 2200);
});
