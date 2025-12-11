const startBtn = document.getElementById("start-btn");
const startMenu = document.getElementById("start-menu");
const contextMenu = document.getElementById("context-menu");
const desktop = document.getElementById("desktop");

startBtn.addEventListener("click", (event) => {
  event.stopPropagation();

  startMenu.classList.toggle("active");

  contextMenu.style.display = "none";
});

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();

  const mouseX = event.clientX;
  const mouseY = event.clientY;

  contextMenu.style.top = `${mouseY}px`;
  contextMenu.style.left = `${mouseX}px`;

  contextMenu.style.display = "flex";

  startMenu.classList.remove("active");
});

document.addEventListener("click", () => {
  contextMenu.style.display = "none";

  startMenu.classList.remove("active");
});

startMenu.addEventListener("click", (event) => {
  event.stopPropagation();
});
