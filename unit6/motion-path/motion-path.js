const rotateControl = document.querySelector("#rotate-control");
const straightControl = document.querySelector("#straight-control");
const stage = document.querySelector("#motion-stage");
const mover = document.querySelector(".mover");

rotateControl.addEventListener("change", () => {
    mover.style.setProperty("--rotate-mode", rotateControl.value);
});

straightControl.addEventListener("change", () => {
    stage.classList.toggle("show-straight", straightControl.checked);
});
