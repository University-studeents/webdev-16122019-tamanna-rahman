// Pause and resume botanical animation

const bloomButton = document.getElementById("bloomToggle");
const bloomFlower = document.querySelector(".botanical-bloom");

if (bloomButton && bloomFlower) {
    bloomButton.addEventListener("click", () => {
        const paused = bloomFlower.classList.toggle("is-paused");

        bloomButton.textContent = paused ? "▶" : "❚❚";

        const label = paused ? "Resume animation" : "Pause animation";

        bloomButton.setAttribute("aria-label", label);
        bloomButton.title = label;
    });
}