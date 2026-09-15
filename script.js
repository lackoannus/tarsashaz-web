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
// --- SÜTI (COOKIE) SÁV LOGIKA ---
document.addEventListener("DOMContentLoaded", () => {
  const sutiSav = document.getElementById("suti-sav");
  const sutiGomb = document.getElementById("suti-elfogad");

  // Megnézzük, el van-e mentve az elfogadás ténye
  const sutiElfogadva = localStorage.getItem("k29_suti_elfogadva");

  // Ha még nincs elfogadva, egy pici késleltetéssel (fél másodperc) felcsúsztatjuk a sávot
  if (!sutiElfogadva) {
    setTimeout(() => {
      sutiSav.classList.add("mutat");
    }, 500);
  }

  // Ha rákattint az Elfogadom gombra
  sutiGomb.addEventListener("click", () => {
    // Eltüntetjük a sávot (lecsúszik)
    sutiSav.classList.remove("mutat");
    // Elmentjük a böngészőbe, hogy többet ne zavarjuk
    localStorage.setItem("k29_suti_elfogadva", "igen");
  });
});
// --- LIGHTBOX ÉS KÖNYVTÁR LOGIKA ---
const kepekAdatai = [
  {
    src: "k29_kepek/konstantin 29 latkep egybe kivulrol.webp",
    cim: "Utcai homlokzat",
  },
  { src: "k29_kepek/k29_utcakep_nemjo.png", cim: "Utcakép" },
  { src: "k29_kepek/k29_udvarkep_nemjo.png", cim: "Belső udvar" },
];

const lightboxTarolo = document.getElementById("lightbox-tarolo");
const lightboxFokep = document.getElementById("lightbox-fokep");
const lightboxCim = document.getElementById("lightbox-cim");
const lightboxKonyvtar = document.getElementById("lightbox-konyvtar");

function megnyitLightbox(index) {
  // 1. Kép és cím beállítása
  frissitLightboxKep(index);

  // 2. Könyvtár (miniatűrök) legenerálása
  lightboxKonyvtar.innerHTML = ""; // Töröljük a régit

  kepekAdatai.forEach((kep, i) => {
    const kisKep = document.createElement("div");
    kisKep.className = `kis-kep-doboz ${i === index ? "kivalasztva" : ""}`;
    kisKep.onclick = () => frissitLightboxKep(i);

    const img = document.createElement("img");
    img.src = kep.src;
    img.alt = kep.cim;

    kisKep.appendChild(img);
    lightboxKonyvtar.appendChild(kisKep);
  });

  // 3. Megjelenítjük a Lightboxot
  lightboxTarolo.classList.add("aktiv");
}

function frissitLightboxKep(index) {
  lightboxFokep.src = kepekAdatai[index].src;
  lightboxCim.textContent = kepekAdatai[index].cim;

  // Frissítjük a kijelölést a könyvtárban
  const osszesKisKep = document.querySelectorAll(".kis-kep-doboz");
  osszesKisKep.forEach((doboz, i) => {
    if (i === index) doboz.classList.add("kivalasztva");
    else doboz.classList.remove("kivalasztva");
  });
}

function bezarLightbox() {
  lightboxTarolo.classList.remove("aktiv");
}
