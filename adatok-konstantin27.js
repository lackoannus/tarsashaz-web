/*
  TARTALÉK: A KONSTANTIN 27. ADATAI (AZ OLDAL MOST NEM TÖLTI BE)
  ==============================================================
  Lacko döntése (2026-12-12): a 15 lakásos alaprajz a Konstantin 27.-é, a
  27-es ház bizonytalan („Hamarosan”). Ha a 27-es oldal elkészül, ez a fájl
  a kiinduló adatkészlet (lakások, szintek, alaprajzok, mintaárak).
  Az alaprajz-képek: kepek/alaprajz/.
  Ha valami változik (ár, eladott lakás, telefonszám), CSAK ezt a fájlt kell
  átírni. A lakáslista, az alaprajz-választó, a lakás adatlapja, az űrlap és
  a Wekerle Plusz jelzés is innen dolgozik.

  Szabály: ahol nincs biztos adat, ott null marad. Az oldal ilyenkor egy
  látható „Ide kerül: …” helyőrzőt mutat, nem talál ki semmit.

  MINTAADAT: { minta: "…" } alakban megadott érték kitalált, valószerű minta
  (Lacko kérése, 2026-12-11). Az oldalon DŐLT betűvel jelenik meg, és alatta
  jelzés, hogy később cserélendő. Ha megvan a valódi adat, írd be sima
  szövegként (idézőjelben), a { minta: … } nélkül.

  Forrás: Profil Trust Kft. engedélyezési terve (E-1.1 – E-1.5, 2026. 10. 16.).
  A terv még NEM végleges: ha változik, a területeket és az alaprajzokat
  frissíteni kell.

  Állapot (allapot): "szabad", "foglalt" vagy "eladva".
  Ár (ar): forintban, egész számként, pl. 64900000. Ha még nincs: null.
  arMinta: true = a szám kitalált mintaár (dőlten látszik). A valódi árnál
  töröld az arMinta sort. A mintaárak számítása: hasznos m² × 1,05 M Ft
  (2. emelet +2%, tetőtér −3%, 50 m² alatt +5%) + erkély/loggia/terasz
  m² × 0,3 × 1,05 M Ft, 100 ezerre kerekítve. Alap: szolnoki új lakások
  kb. 1 M Ft/m² (biztosdontes.hu, OTP Ingatlanpont, 2026. 01.).
*/

window.K27_TARTALEK = {
  projekt: {
    nev: "Konstantin 27.",
    cim: "5000 Szolnok, Konstantin utca 27.",
    atadas: { minta: "2027. IV. negyedév" },
    lakasokSzama: 15,
    szintek: "Földszint + 4 szint (a felső kettő tetőtéri)",
    lift: "Van",
    energiaosztaly: { minta: "BB (közel nulla energiaigényű)" },
    futes: { minta: "Hőszivattyú, padlófűtés" },
    // Gépkocsitárolók és beállók a földszinti terv szerint
    garazs: "8 zárt gépkocsitároló, 8 beálló (P1–P8)",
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

  // Szintek. "alaprajz": a szint alaprajza háttérképként.
  // "lakasos": false = ezen a szinten nincs lakás (csak tájékoztató rajz).
  // A lakások "alakzat" koordinátái a 0 140 1760 1560 rajzlapon értendők
  // (az alaprajz-képek erre a méretre vannak vágva).
  szintek: [
    { id: "fsz", nev: "Földszint", alaprajz: "kepek/alaprajz/szint-fsz.webp", lakasos: false,
      megjegyzes: "A földszinten gépkocsitárolók, tárolók és a bejárat vannak, lakás nincs." },
    { id: "1", nev: "1. emelet", alaprajz: "kepek/alaprajz/szint-1.webp", lakasos: true },
    { id: "2", nev: "2. emelet", alaprajz: "kepek/alaprajz/szint-2.webp", lakasos: true },
    { id: "3", nev: "3. emelet (tetőtér)", alaprajz: "kepek/alaprajz/szint-3.webp", lakasos: true },
    { id: "4", nev: "4. emelet (tetőtér)", alaprajz: "kepek/alaprajz/szint-4.webp", lakasos: true },
  ],

  lakasok: [
    {
      id: "11",
      szint: "1",
      szobak: "Nappali + 2 hálószoba",
      terulet: 66.98, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Loggia", terulet: 7.78 }, { nev: "Erkély", terulet: 12.02 }],
      tajolas: null,
      ar: 76600000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-11.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M40 250 H650 V870 H40 Z",
    },
    {
      id: "12",
      szint: "1",
      szobak: "1 szoba (lakószoba-étkező)",
      terulet: 37.43, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [],
      tajolas: null,
      ar: 41300000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-12.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M650 430 H1010 V870 H650 Z",
    },
    {
      id: "13",
      szint: "1",
      szobak: "Nappali + 3 hálószoba",
      terulet: 77.65, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Loggia", terulet: 11.8 }, { nev: "Erkély", terulet: 13.81 }],
      tajolas: null,
      ar: 89600000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-13.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 830 H1240 V1190 H1720 V1660 H860 V1210 H1010 Z",
    },
    {
      id: "14",
      szint: "1",
      szobak: "1 szoba (lakószoba)",
      terulet: 46.66, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [],
      tajolas: null,
      ar: 51400000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-14.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1240 830 H1720 V1190 H1240 Z",
    },
    {
      id: "15",
      szint: "1",
      szobak: "Nappali + 1 hálószoba",
      terulet: 61.54, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Erkély", terulet: 7.11 }],
      tajolas: null,
      ar: 66900000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-15.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 170 H1720 V830 H1400 V600 H1250 V280 H1010 Z",
    },
    {
      id: "21",
      szint: "2",
      szobak: "Nappali + 2 hálószoba",
      terulet: 66.98, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Loggia", terulet: 7.78 }, { nev: "Loggia", terulet: 12.02 }],
      tajolas: null,
      ar: 78000000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-21.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M40 250 H650 V870 H40 Z",
    },
    {
      id: "22",
      szint: "2",
      szobak: "1 szoba (lakószoba-étkező)",
      terulet: 37.43, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [],
      tajolas: null,
      ar: 42100000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-22.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M650 430 H1010 V870 H650 Z",
    },
    {
      id: "23",
      szint: "2",
      szobak: "Nappali + 3 hálószoba",
      terulet: 77.65, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Loggia", terulet: 11.8 }, { nev: "Erkély", terulet: 13.81 }],
      tajolas: null,
      ar: 91200000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-23.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 830 H1240 V1190 H1720 V1660 H860 V1210 H1010 Z",
    },
    {
      id: "24",
      szint: "2",
      szobak: "1 szoba (lakószoba)",
      terulet: 46.66, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [],
      tajolas: null,
      ar: 52500000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-24.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1240 830 H1720 V1190 H1240 Z",
    },
    {
      id: "25",
      szint: "2",
      szobak: "Nappali + 1 hálószoba",
      terulet: 61.46, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Erkély", terulet: 7.11 }],
      tajolas: null,
      ar: 68100000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-25.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 170 H1720 V830 H1400 V600 H1250 V280 H1010 Z",
    },
    {
      id: "31",
      szint: "3",
      szobak: "Nappali + 2 hálószoba",
      terulet: 87.8, // hasznos alapterület, m²
      netto: 104.25, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Terasz", terulet: 13.2 }],
      tajolas: null,
      ar: 93600000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-31.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M40 330 H1010 V870 H40 Z",
    },
    {
      id: "32",
      szint: "3",
      szobak: "Nappali + 3 hálószoba",
      terulet: 77.65, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Erkély", terulet: 12.5 }, { nev: "Erkély", terulet: 11.96 }],
      tajolas: null,
      ar: 86800000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-32.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 830 H1240 V1190 H1720 V1660 H860 V1210 H1010 Z",
    },
    {
      id: "33",
      szint: "3",
      szobak: "1 szoba (lakószoba)",
      terulet: 35.68, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Erkély", terulet: 11.54 }],
      tajolas: null,
      ar: 41800000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-33.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1240 830 H1720 V1190 H1240 Z",
    },
    {
      id: "34",
      szint: "3",
      szobak: "Nappali + 1 hálószoba",
      terulet: 61.58, // hasznos alapterület, m²
      netto: null, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [{ nev: "Erkély", terulet: 7.11 }],
      tajolas: null,
      ar: 65000000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-34.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1010 170 H1720 V830 H1400 V600 H1250 V280 H1010 Z",
    },
    {
      id: "41",
      szint: "4",
      szobak: "Nappali + 2 hálószoba",
      terulet: 69.69, // hasznos alapterület, m²
      netto: 84.82, // tetőtérben a nettó (ferde falakkal együtt), m²
      kulter: [],
      tajolas: null,
      ar: 71000000,
      arMinta: true, // MINTAÁR: kitalált, cserélendő (dőlten jelenik meg)
      allapot: "szabad",
      alaprajz: "kepek/alaprajz/lakas-41.webp",
      pdf: null,
      // Belső képek, pl. [{ src: "kepek/lakas-11-nappali.webp", cim: "Nappali" }]
      belsoKepek: [],
      alakzat: "M1080 830 H1580 V1610 H1080 Z",
    },
  ],

  // Az építés fázisai. allapot: "kesz", "folyamatban" vagy null (megadandó).
  epites: [
    { nev: "Építési engedély", allapot: null, datum: null },
    { nev: "Alapozás", allapot: null, datum: null },
    { nev: "Szerkezetépítés", allapot: null, datum: null },
    { nev: "Tető és nyílászárók", allapot: null, datum: null },
    { nev: "Belső munkák", allapot: null, datum: null },
    { nev: "Átadás", allapot: null, datum: null },
  ],
};
