const galeria = document.querySelector(".kepgaleria");
const eredetiKepek = document.querySelectorAll(".kepgaleria img");
let isAnimating = false;

eredetiKepek.forEach((kep) => {
  let duplikaltKep = kep.cloneNode(true);
  galeria.appendChild(duplikaltKep);
});

galeria.prepend(galeria.lastElementChild);
galeria.style.transform =
  "translateX(calc(-200% -var(--galeria-gap)-var(--galeria-gap)))";

function plusSlides(n) {
  if (isAnimating) return;
  isAnimating = true;

  if (n === 1) {
    galeria.style.transition = "transform 0.6s cubic-bezier(0.5, 1, 0.5, 1)";

    galeria.style.transform =
      "translateX(calc(-300% - var(--galeria-gap) - var(--galeria-gap) - var(--galeria-gap)))";

    setTimeout(() => {
      galeria.appendChild(galeria.firstElementChild);

      galeria.style.transition = "none";
      galeria.style.transform =
        "translateX(calc(-200% - var(--galeria-gap) - var(--galeria-gap)))";

      isAnimating = false;
    }, 600);
  } else {
    galeria.style.transition = "transform 0.6s cubic-bezier(0.5, 1, 0.5, 1)";

    galeria.style.transform = "translateX(calc(-100% - var(--galeria-gap)))";

    setTimeout(() => {
      galeria.prepend(galeria.lastElementChild);

      galeria.style.transition = "none";
      galeria.style.transform =
        "translateX(calc(-200% - var(--galeria-gap) - var(--galeria-gap)))";

      isAnimating = false;
    }, 600);
  }
}
