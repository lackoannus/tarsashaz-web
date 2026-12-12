/*
  KONSTANTIN 29. – AZ OLDAL ÖSSZES ADATA EGY HELYEN
  =================================================
  Ha valami változik (ár, eladott lakás, telefonszám), CSAK ezt a fájlt kell
  átírni. A lakáslista, az alaprajz-választó, a lakás adatlapja és az űrlap
  is innen dolgozik.

  Szabály: ahol nincs biztos adat, ott null marad. Az oldal ilyenkor egy
  látható „Ide kerül: …” helyőrzőt mutat, nem talál ki semmit.

  MINTAADAT: { minta: "…" } alakban megadott érték kitalált, valószerű minta
  (Lacko kérése, 2026-12-11). Az oldalon DŐLT betűvel jelenik meg. Ha megvan
  a valódi adat, írd be sima szövegként, a { minta: … } nélkül.

  A 15 lakásos engedélyezési terv a Konstantin 27.-é (Lacko, 2026-12-12),
  ezért a lakások és a szintek itt üresek. A 27-es adatai:
  adatok-konstantin27.js (az oldal nem tölti be).

  Lakás mezők: id, szint, szobak, terulet, netto, kulter, tajolas, ar,
  arMinta, allapot ("szabad" / "foglalt" / "eladva"), alaprajz, pdf,
  belsoKepek, alakzat.
*/

window.K29 = {
  projekt: {
    nev: "Konstantin 29.",
    cim: "5000 Szolnok, Konstantin utca 29.",
    atadas: { minta: "2027. IV. negyedév" },
    lakasokSzama: null, // pl. 15
    szintek: null, // pl. "Földszint + 4 szint"
    szintekRovid: null, // a nagy számhoz, pl. "4 + fsz."
    lift: null, // "Van" vagy "Nincs"
    energiaosztaly: { minta: "BB (közel nulla energiaigényű)" },
    futes: { minta: "Hőszivattyú, padlófűtés" },
    garazs: null, // pl. "8 zárt gépkocsitároló, 8 beálló"
    garazsRovid: null, // a nagy számhoz, pl. "8 + 8"
    garazsAr: { minta: "Zárt gépkocsitároló 6,5 M Ft, beálló 2,5 M Ft" },
    // A műszaki leírás PDF útvonala, pl. "dokumentumok/muszaki-leiras.pdf"
    muszakiLeirasPdf: null,
    foglalo: { minta: "A vételár 10%-a, a foglalási szerződés aláírásakor" },
    fizetes: { minta: "Adásvételi szerződéskor 20%, szerkezetkész állapotban 30%, átadáskor 40%" },
    afa: { minta: "5% (új lakás)" },
  },

  // A terv fejléce szerint (ellenőrizendő)
  epitteto: {
    nev: "Arany Lakóházépítő Kft.",
    cim: "5000 Szolnok, Századok utca 6.",
  },

  ertekesito: {
    nev: { minta: "Kovács Anna" },
    telefon: { minta: "+36 30 000 0000" }, // mintánál nincs hívható link
    email: { minta: "ertekesites@pelda.hu" }, // mintánál az űrlap nem nyit levelet
    elerhetoseg: { minta: "Hétköznap 9–17 óra" },
    foto: null, // pl. "kepek/ertekesito.webp"
    bejaras: { minta: "Előre egyeztetett időpontban, az építkezésen" },
  },

  kivitelezo: {
    nev: "Károlyház Kft.",
    referenciak: "https://lackoannus.github.io/karolyhaz-web/munkaink.html",
  },

  // Szintek és lakások: a 29-es ház alaprajzai még nincsenek meg.
  // Amíg üres, az oldal helyőrzőt mutat a lakáslista és az alaprajz helyén.
  // Kitöltés: ugyanúgy, mint az adatok-konstantin27.js-ben.
  szintek: [],
  lakasok: [],

  epites: [
    { nev: "Építési engedély", allapot: null, datum: null },
    { nev: "Alapozás", allapot: null, datum: null },
    { nev: "Szerkezetépítés", allapot: null, datum: null },
    { nev: "Tető és nyílászárók", allapot: null, datum: null },
    { nev: "Belső munkák", allapot: null, datum: null },
    { nev: "Átadás", allapot: null, datum: null },
  ],
};
