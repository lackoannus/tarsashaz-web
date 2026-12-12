/*
  Konstantin 29. – működés
  Minden adat az adatok.js fájlból jön (window.K29).
  Részek: menü, hero tények, lakásválasztó (alaprajz + lista + adatlap),
  finanszírozás, építés állása, értékesítő, űrlap, galéria, süti, térkép.
*/
(function () {
  "use strict";

  var D = window.K29;
  if (!D) return;

  var ALLAPOT_NEV = { szabad: "Szabad", foglalt: "Foglalt", eladva: "Eladva" };

  /* ---------- Segédfüggvények ---------- */
  function $(sel, gyoker) {
    return (gyoker || document).querySelector(sel);
  }
  function $$(sel, gyoker) {
    return Array.prototype.slice.call((gyoker || document).querySelectorAll(sel));
  }
  function elem(tag, attr, gyerekek) {
    var e = document.createElement(tag);
    if (attr) {
      Object.keys(attr).forEach(function (k) {
        if (k === "text") e.textContent = attr[k];
        else if (k === "class") e.className = attr[k];
        else e.setAttribute(k, attr[k]);
      });
    }
    (gyerekek || []).forEach(function (g) {
      if (g) e.appendChild(typeof g === "string" ? document.createTextNode(g) : g);
    });
    return e;
  }
  function helyorzoSzoveg(szoveg) {
    return elem("span", { class: "helyorzo-szoveg", text: szoveg || "megadandó" });
  }
  // Mintaadat: { minta: "…" } – kitalált, valószerű érték, dőlt betűvel
  function mintaE(v) {
    return !!(v && typeof v === "object" && v.minta);
  }
  function mintaSzoveg(szoveg) {
    return elem("em", { class: "minta-adat", title: "Mintaadat, később cserélendő", text: szoveg });
  }
  function ertekVagyHelyorzo(ertek, helyorzo) {
    if (mintaE(ertek)) return mintaSzoveg(ertek.minta);
    return ertek ? document.createTextNode(ertek) : helyorzoSzoveg(helyorzo);
  }
  function kepHelyorzo(szoveg) {
    return elem("figure", { class: "kep-helyorzo" }, [
      elem("img", { src: "kepek/helyorzo-kep.svg", alt: "", width: "800", height: "600", loading: "lazy" }),
      elem("figcaption", { text: "Ide kerül: " + szoveg }),
    ]);
  }
  function mintaMegjegyzes() {
    return elem("p", { class: "minta-megjegyzes", text: "A dőlt betűs adatok mintaadatok, a végleges adatok később kerülnek a helyükre." });
  }
  // Ár szövegként; mintaárnál dőlt
  function arElem(l, szoveg) {
    return l.arMinta ? mintaSzoveg(szoveg) : document.createTextNode(szoveg);
  }
  // Ár helyőrző: szögletes zárójelben, mi kerül oda
  function arHelyorzo(szoveg) {
    return helyorzoSzoveg("[" + (szoveg || "Ide kerül: a bruttó ár") + "]");
  }
  function arSzoveg(ar) {
    var millio = ar / 1000000;
    return millio.toLocaleString("hu-HU", { maximumFractionDigits: 1 }) + " M Ft";
  }
  function m2(x) {
    return Number(x).toLocaleString("hu-HU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " m²";
  }
  function kulterSzoveg(l) {
    if (!l.kulter || !l.kulter.length) return "–";
    return l.kulter
      .map(function (k) {
        return k.nev + " " + m2(k.terulet);
      })
      .join(" + ");
  }
  function kulterOsszeg(l) {
    if (!l.kulter || !l.kulter.length) return "–";
    var ossz = l.kulter.reduce(function (a, k) {
      return a + k.terulet;
    }, 0);
    return m2(Math.round(ossz * 100) / 100);
  }
  function lakasNev(l) {
    return "Lakás " + l.id;
  }
  function szintNev(id) {
    var sz = D.szintek.filter(function (s) {
      return s.id === id;
    })[0];
    return sz ? sz.nev : id;
  }
  function lakasById(id) {
    return D.lakasok.filter(function (l) {
      return l.id === id;
    })[0];
  }
  function adatSor(cimke, ertekNode) {
    return elem("div", null, [elem("dt", { text: cimke }), elem("dd", null, [ertekNode])]);
  }

  /* ---------- Menü (mobilon lenyíló) ---------- */
  var menuGomb = $(".menu-gomb");
  var menu = $("#fomenu");
  if (menuGomb && menu) {
    menuGomb.addEventListener("click", function () {
      var nyitva = menu.classList.toggle("nyitva");
      menuGomb.setAttribute("aria-expanded", String(nyitva));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("nyitva");
        menuGomb.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Hero tények és ház adatai ---------- */
  var p = D.projekt;
  var szabadok = D.lakasok.filter(function (l) {
    return l.allapot === "szabad";
  });
  var arak = D.lakasok
    .filter(function (l) { return l.allapot !== "eladva"; })
    .map(function (l) {
      return l.ar;
    })
    .filter(Boolean);
  var legkisebbAr = arak.length ? Math.min.apply(null, arak) : null;
  var vanMintaAr = D.lakasok.some(function (l) { return l.arMinta; });
  // Ha még nincs lakás- vagy alaprajzadat, helyőrzők jelennek meg
  var vanLakas = D.lakasok.length > 0;
  var vanAlaprajz = D.szintek.length > 0;

  var tenyek = $("[data-tenyek]");
  if (tenyek) {
    tenyek.appendChild(adatSor("Lakások", vanLakas ? document.createTextNode(D.lakasok.length + " db") : p.lakasokSzama ? document.createTextNode(p.lakasokSzama + " db") : arHelyorzo("Ide kerül: a lakások száma")));
    tenyek.appendChild(adatSor("Ár", legkisebbAr ? arElem({ arMinta: vanMintaAr }, arSzoveg(legkisebbAr) + "-tól") : arHelyorzo("Ide kerül: a legkisebb ár")));
    tenyek.appendChild(adatSor("Átadás", ertekVagyHelyorzo(p.atadas)));
  }

  var hazSzamok = $("[data-haz-szamok]");
  if (hazSzamok) {
    var teruletSav = null;
    if (vanLakas) {
      var teruletek = D.lakasok.map(function (l) { return l.terulet; });
      teruletSav = Math.floor(Math.min.apply(null, teruletek)) + "–" + Math.ceil(Math.max.apply(null, teruletek));
    }
    [
      [vanLakas ? String(D.lakasok.length) : p.lakasokSzama ? String(p.lakasokSzama) : null, "lakás", "lakásszám"],
      [teruletSav, "m² lakóterület", "méretek"],
      [p.szintekRovid, p.lift === "Van" ? "szint, lifttel" : "szint", "szintek"],
      [p.garazsRovid, "garázs és beálló", "garázsok"],
    ].forEach(function (sz) {
      var szam = sz[0]
        ? elem("strong", { text: sz[0] })
        : elem("strong", { class: "haz-szam-helyorzo" }, [helyorzoSzoveg("[Ide kerül: " + sz[2] + "]")]);
      hazSzamok.appendChild(elem("li", null, [szam, elem("span", { text: sz[1] })]));
    });
  }

  var hazAdatok = $("[data-haz-adatok]");
  if (hazAdatok) {
    [
      ["Várható átadás", p.atadas],
      ["Energetikai osztály", p.energiaosztaly],
      ["Fűtés", p.futes],
      ["Szintek", p.szintek],
      ["Építtető", D.epitteto ? D.epitteto.nev : null],
      ["Generálkivitelező", D.kivitelezo.nev],
    ].forEach(function (s) {
      hazAdatok.appendChild(adatSor(s[0], ertekVagyHelyorzo(s[1])));
    });
    hazAdatok.parentNode.insertBefore(mintaMegjegyzes(), hazAdatok.nextSibling);
  }

  /* ---------- Lakásválasztó: szint fülek + alaprajz ---------- */
  var SVG = "http://www.w3.org/2000/svg";
  var fulek = $("[data-szint-fulek]");
  var rajz = $("[data-szint-rajz]");
  var lista = $("[data-lakas-lista]");
  var elsoLakasos = D.szintek.filter(function (s) {
    return s.lakasos !== false;
  })[0];
  var aktivSzint = vanAlaprajz ? (elsoLakasos || D.szintek[0]).id : null;
  var szintMegjegyzes = $("[data-szint-megjegyzes]");

  function svgElem(tag, attr) {
    var e = document.createElementNS(SVG, tag);
    Object.keys(attr || {}).forEach(function (k) {
      e.setAttribute(k, attr[k]);
    });
    return e;
  }

  // Egy szint rajza. kiemeltId: ezt a lakást emeli ki; kattinthato: lehet-e választani.
  function szintRajz(szintId, kiemeltId, kattinthato) {
    var szint = D.szintek.filter(function (s) {
      return s.id === szintId;
    })[0];
    var svg = svgElem("svg", { viewBox: "0 140 1760 1560", role: "group", "aria-label": szint.nev + " alaprajza" });

    if (szint.alaprajz) {
      svg.appendChild(svgElem("image", { href: szint.alaprajz, x: 0, y: 140, width: 1760, height: 1560 }));
    } else {
      svg.appendChild(svgElem("rect", { class: "rajz-kontur", x: 10, y: 150, width: 1740, height: 1540, rx: 4 }));
    }

    D.lakasok
      .filter(function (l) {
        return l.szint === szintId;
      })
      .forEach(function (l) {
        var g = svgElem("g", { class: "rajz-lakas " + l.allapot + (l.id === kiemeltId ? " kiemelt" : ""), "data-lakas": l.id });
        if (kattinthato) {
          g.setAttribute("tabindex", "0");
          g.setAttribute("role", "button");
          g.setAttribute(
            "aria-label",
            lakasNev(l) + ", " + l.szobak + ", " + m2(l.terulet) + ", " + ALLAPOT_NEV[l.allapot] + ". Adatlap megnyitása."
          );
        }
        var ut = svgElem("path", { d: l.alakzat });
        g.appendChild(ut);
        svg.appendChild(g);
        // Felirat a lakás közepére
        var b = { x: 0, y: 0, width: 0, height: 0 };
        // A középpontot az alakzat számaiból becsüljük (getBBox csak megjelenítés után megy).
        var szamok = (l.alakzat.match(/-?\d+(\.\d+)?/g) || []).map(Number);
        var xs = [], ys = [];
        var parancsok = l.alakzat.match(/[MLHVZ][^MLHVZ]*/gi) || [];
        var x = 0, y = 0;
        parancsok.forEach(function (c) {
          var t = c[0].toUpperCase();
          var n = (c.slice(1).match(/-?\d+(\.\d+)?/g) || []).map(Number);
          if (t === "M" || t === "L") { x = n[0]; y = n[1]; }
          else if (t === "H") { x = n[0]; }
          else if (t === "V") { y = n[0]; }
          if (t !== "Z") { xs.push(x); ys.push(y); }
        });
        if (xs.length) {
          b.x = Math.min.apply(null, xs);
          b.y = Math.min.apply(null, ys);
          b.width = Math.max.apply(null, xs) - b.x;
          b.height = Math.max.apply(null, ys) - b.y;
        } else if (szamok.length) {
          b.x = szamok[0];
          b.y = szamok[1];
        }
        var kx = b.x + b.width / 2;
        var ky = b.y + b.height / 2;
        var cim = svgElem("text", { x: kx, y: ky - 10, "text-anchor": "middle", class: "rajz-cim" });
        cim.textContent = l.id;
        var adat = svgElem("text", { x: kx, y: ky + 40, "text-anchor": "middle", class: "rajz-adat" });
        adat.textContent = m2(l.terulet);
        g.appendChild(cim);
        g.appendChild(adat);
      });

    if (!szint.alaprajz) {
      var t = svgElem("text", { x: 880, y: 1680, "text-anchor": "middle", class: "rajz-helyorzo-szoveg" });
      t.textContent = "Sematikus vázlat – ide kerül a pontos szintalaprajz";
      svg.appendChild(t);
    }
    return svg;
  }

  function szintValtas(szintId, kiemeltId) {
    aktivSzint = szintId;
    $$(".szint-ful", fulek).forEach(function (f) {
      f.setAttribute("aria-selected", String(f.dataset.szint === szintId));
      f.tabIndex = f.dataset.szint === szintId ? 0 : -1;
    });
    rajz.innerHTML = "";
    rajz.appendChild(szintRajz(szintId, kiemeltId, true));
    var sz = D.szintek.filter(function (s) { return s.id === szintId; })[0];
    if (szintMegjegyzes) szintMegjegyzes.textContent = (sz && sz.megjegyzes) || "";
  }

  function kiemel(id) {
    $$(".rajz-lakas", rajz).forEach(function (g) {
      g.classList.toggle("kiemelt", g.dataset.lakas === id);
    });
    $$("li[data-lakas]", lista).forEach(function (li) {
      li.classList.toggle("kiemelt", li.dataset.lakas === id);
    });
  }

  if (rajz && !vanAlaprajz) {
    // Még nincs alaprajz: helyőrző kép, fülek és jelmagyarázat nélkül
    if (fulek) fulek.hidden = true;
    var jm = $(".jelmagyarazat");
    if (jm) jm.hidden = true;
    rajz.appendChild(kepHelyorzo("a Konstantin 29. szintalaprajzai, kattintható lakásokkal"));
  }

  if (fulek && rajz && vanAlaprajz) {
    D.szintek.forEach(function (s) {
      var db = D.lakasok.filter(function (l) {
        return l.szint === s.id;
      }).length;
      var ful = elem("button", { type: "button", class: "szint-ful", role: "tab", "data-szint": s.id }, [
        s.nev + " ",
        elem("span", { class: "szint-ful-szam", text: s.lakasos === false ? "(parkolás)" : "(" + db + " lakás)" }),
      ]);
      ful.addEventListener("click", function () {
        szintValtas(s.id);
      });
      fulek.appendChild(ful);
    });
    // Nyilakkal is lehet váltani a fülek között
    fulek.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var idx = D.szintek.map(function (s) { return s.id; }).indexOf(aktivSzint);
      idx = (idx + (e.key === "ArrowRight" ? 1 : -1) + D.szintek.length) % D.szintek.length;
      szintValtas(D.szintek[idx].id);
      $(".szint-ful[aria-selected='true']", fulek).focus();
    });
    szintValtas(aktivSzint);

    rajz.addEventListener("click", function (e) {
      var g = e.target.closest(".rajz-lakas");
      if (g) adatlapNyit(g.dataset.lakas);
    });
    rajz.addEventListener("keydown", function (e) {
      var g = e.target.closest && e.target.closest(".rajz-lakas");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        adatlapNyit(g.dataset.lakas);
      }
    });
    rajz.addEventListener("mouseover", function (e) {
      var g = e.target.closest(".rajz-lakas");
      if (g) kiemel(g.dataset.lakas);
    });
    rajz.addEventListener("focusin", function (e) {
      var g = e.target.closest(".rajz-lakas");
      if (g) kiemel(g.dataset.lakas);
    });
  }

  /* ---------- Lakáslista: kártyák képpel ---------- */
  if (lista && !vanLakas) {
    // Még nincs lakásadat: helyőrző kártyák
    lista.innerHTML = "";
    for (var h = 0; h < 6; h++) {
      lista.appendChild(
        elem("li", { class: "lakas-kartya lakas-kartya-helyorzo" }, [
          elem("div", { class: "lakas-kartya-gomb" }, [
            elem("span", { class: "lakas-kartya-kep" }, [
              elem("img", { src: "kepek/helyorzo-kep.svg", alt: "", width: "800", height: "600", loading: "lazy" }),
              elem("span", { class: "kep-cimke", text: "Ide kerül: belső kép" }),
            ]),
            elem("span", { class: "lakas-kartya-test" }, [
              elem("span", { class: "lakas-kartya-fej" }, [elem("strong", null, [helyorzoSzoveg("[Ide kerül: lakás neve]")])]),
              elem("span", { class: "lakas-kartya-szoba" }, [helyorzoSzoveg("[szint, szobák, alapterület, erkély]")]),
              elem("span", { class: "lakas-kartya-lab" }, [elem("span", { class: "lakas-kartya-ar" }, [arHelyorzo("Ide kerül: bruttó ár")])]),
            ]),
          ]),
        ])
      );
    }
    var szuroUres = $("[data-lakas-szuro]");
    if (szuroUres) szuroUres.hidden = true;
  }

  if (lista && vanLakas) {
    lista.innerHTML = "";
    D.lakasok.forEach(function (l) {
      var vanKep = l.belsoKepek && l.belsoKepek.length;
      var kepDoboz = elem("span", { class: "lakas-kartya-kep" }, [
        elem("img", { src: vanKep ? l.belsoKepek[0].src : "kepek/helyorzo-kep.svg", alt: "", width: "800", height: "600", loading: "lazy" }),
        vanKep ? null : elem("span", { class: "kep-cimke", text: "Ide kerül: belső kép" }),
        elem("span", { class: "statusz statusz-" + l.allapot, text: ALLAPOT_NEV[l.allapot] }),
      ]);
      var ar =
        l.allapot === "eladva"
          ? document.createTextNode("Eladva")
          : l.ar
          ? arElem(l, arSzoveg(l.ar))
          : arHelyorzo("Ide kerül: bruttó ár");
      var kulter = kulterOsszeg(l);
      var gomb = elem(
        "button",
        { type: "button", class: "lakas-kartya-gomb", "aria-label": lakasNev(l) + " adatlapja: " + szintNev(l.szint) + ", " + l.szobak + ", " + m2(l.terulet) },
        [
          kepDoboz,
          elem("span", { class: "lakas-kartya-test" }, [
            elem("span", { class: "lakas-kartya-fej" }, [
              elem("strong", { text: lakasNev(l) }),
              elem("span", { text: szintNev(l.szint) }),
            ]),
            elem("span", { class: "lakas-kartya-szoba", text: l.szobak }),
            elem("span", { class: "lakas-kartya-adatok" }, [
              elem("span", { text: m2(l.terulet) }),
              elem("span", { text: kulter === "–" ? "Erkély nélkül" : "Erkély, loggia: " + kulter }),
            ]),
            elem("span", { class: "lakas-kartya-lab" }, [
              elem("span", { class: "lakas-kartya-ar" }, [ar]),
              elem("span", { class: "lakas-kartya-tovabb", "aria-hidden": "true", text: "Részletek ›" }),
            ]),
          ]),
        ]
      );
      gomb.addEventListener("click", function () {
        adatlapNyit(l.id);
      });
      lista.appendChild(elem("li", { class: "lakas-kartya " + l.allapot, "data-lakas": l.id, "data-szint": l.szint }, [gomb]));
    });

    // Szűrő szint szerint
    var szuro = $("[data-lakas-szuro]");
    if (szuro) {
      var opciok = [{ id: "", nev: "Összes" }].concat(
        D.szintek.filter(function (sz) { return sz.lakasos !== false; })
      );
      opciok.forEach(function (o, i) {
        var g = elem("button", { type: "button", class: "szuro-gomb", "aria-pressed": String(i === 0), "data-szint": o.id, text: o.nev });
        g.addEventListener("click", function () {
          $$(".szuro-gomb", szuro).forEach(function (x) { x.setAttribute("aria-pressed", String(x === g)); });
          $$("li[data-lakas]", lista).forEach(function (li) {
            li.hidden = !!o.id && li.dataset.szint !== o.id;
          });
        });
        szuro.appendChild(g);
      });
    }
  }

  var osszesito = $("[data-osszesito]");
  if (osszesito) {
    var foglalt = D.lakasok.filter(function (l) { return l.allapot === "foglalt"; }).length;
    var eladva = D.lakasok.filter(function (l) { return l.allapot === "eladva"; }).length;
    if (vanLakas) {
      osszesito.textContent =
        D.lakasok.length + " lakás · " + szabadok.length + " szabad · " + foglalt + " foglalt · " + eladva + " eladva";
    } else {
      osszesito.appendChild(helyorzoSzoveg("[Ide kerül: a lakások száma és állapota. A Konstantin 29. alaprajzai még nem érkeztek meg.]"));
    }
  }

  /* ---------- Lakás adatlap ---------- */
  var adatlap = $("[data-adatlap]");
  var adatlapTartalom = $("[data-adatlap-tartalom]");
  var adatlapBezar = $("[data-adatlap-bezar]");

  function adatlapNyit(id) {
    var l = lakasById(id);
    if (!l || !adatlap) return;
    kiemel(id);
    adatlapTartalom.innerHTML = "";

    var fej = elem("div", { class: "adatlap-fej" }, [
      elem("h2", { id: "adatlap-cim", text: lakasNev(l) }),
      elem("span", { class: "statusz statusz-" + l.allapot, text: ALLAPOT_NEV[l.allapot] }),
    ]);

    var alaprajz = l.alaprajz
      ? elem("figure", { class: "adatlap-alaprajz-kep" }, [
          elem("img", { src: l.alaprajz, alt: lakasNev(l) + " alaprajza a helyiségekkel és méretekkel" }),
          elem("figcaption", { text: "Az engedélyezési terv kivágata. A terv még nem végleges; a végleges, egyszerűsített értékesítési alaprajz később kerül ide." }),
        ])
      : elem("div", { class: "helyorzo adatlap-alaprajz", text: "Ide kerül: a(z) " + lakasNev(l) + " pontos, bútorozott alaprajza, méretekkel." });

    var hely = elem("div", { class: "adatlap-hely" }, [
      elem("p", { text: "A lakás helye: " + szintNev(l.szint) }),
      szintRajz(l.szint, l.id, false),
    ]);

    // Belső képek: amíg nincs valódi kép, helyőrző (nem teszünk ki idegen fotót)
    var belso = elem("div", { class: "adatlap-belsokep" }, [elem("p", { class: "adatlap-belsokep-cim", text: "Belső képek" })]);
    if (l.belsoKepek && l.belsoKepek.length) {
      var belsoRacs = elem("div", { class: "adatlap-belsokep-racs" });
      l.belsoKepek.forEach(function (k) {
        belsoRacs.appendChild(
          elem("figure", null, [
            elem("img", { src: k.src, alt: lakasNev(l) + ": " + (k.cim || "belső kép"), loading: "lazy" }),
            k.cim ? elem("figcaption", { text: k.cim }) : null,
          ])
        );
      });
      belso.appendChild(belsoRacs);
    } else {
      belso.appendChild(
        elem("div", { class: "adatlap-belsokep-racs" }, ["nappali és konyha", "hálószoba", "fürdőszoba"].map(function (h) {
          return kepHelyorzo(h);
        }))
      );
    }

    var bal = elem("div", null, [alaprajz, belso, hely]);

    var adatok = elem("dl", { class: "adat-lista" }, [
      adatSor("Szint", document.createTextNode(szintNev(l.szint))),
      adatSor("Szobák", document.createTextNode(l.szobak)),
      adatSor("Hasznos alapterület", document.createTextNode(m2(l.terulet))),
      l.netto ? adatSor("Nettó alapterület (tetőtér)", document.createTextNode(m2(l.netto))) : null,
      adatSor("Erkély, loggia, terasz", document.createTextNode(kulterSzoveg(l))),
      adatSor("Tájolás", ertekVagyHelyorzo(l.tajolas)),
      adatSor("Négyzetméterár", l.ar ? arElem(l, Math.round(l.ar / l.terulet).toLocaleString("hu-HU") + " Ft/m²") : arHelyorzo("Ide kerül: az ár ÷ hasznos alapterület")),
    ]);

    var arBlokk =
      l.allapot === "eladva"
        ? elem("p", { class: "adatlap-ar", text: "Eladva" })
        : l.ar
        ? elem("p", { class: "adatlap-ar" }, [arElem(l, arSzoveg(l.ar))])
        : elem("p", { class: "adatlap-ar" }, [arHelyorzo("Ide kerül: a lakás bruttó vételára forintban")]);

    var gombok = elem("div", { class: "gomb-sor" });
    if (l.allapot !== "eladva") {
      var erdekel = elem("a", { href: "#kapcsolat", class: "gomb", text: "Érdekel ez a lakás" });
      erdekel.addEventListener("click", function () {
        var v = $("[data-lakas-valaszto]");
        if (v) v.value = lakasNev(l);
        adatlap.close();
      });
      gombok.appendChild(erdekel);
    }
    if (l.pdf) {
      gombok.appendChild(elem("a", { href: l.pdf, class: "gomb gomb-masodlagos", download: "", text: "Adatlap letöltése (PDF)" }));
    }
    var jobb = elem("div", null, [arBlokk, adatok, gombok]);
    if (!l.pdf) jobb.appendChild(elem("p", { class: "helyorzo", text: "Ide kerül: a lakás adatlapja PDF-ben, letölthetően." }));
    $$(".helyorzo", jobb).forEach(function (h) { h.style.marginTop = "1rem"; });

    adatlapTartalom.appendChild(fej);
    adatlapTartalom.appendChild(elem("div", { class: "adatlap-racs" }, [bal, jobb]));

    if (typeof adatlap.showModal === "function") adatlap.showModal();
    else adatlap.setAttribute("open", "");
  }
  if (adatlapBezar) {
    adatlapBezar.addEventListener("click", function () {
      adatlap.close();
    });
    adatlap.addEventListener("click", function (e) {
      if (e.target === adatlap) adatlap.close();
    });
  }

  /* ---------- Finanszírozás, építés ---------- */
  var fizetes = $("[data-fizetes]");
  if (fizetes) {
    fizetes.appendChild(adatSor("Foglaló", ertekVagyHelyorzo(p.foglalo)));
    fizetes.appendChild(adatSor("Fizetési ütemezés", ertekVagyHelyorzo(p.fizetes)));
    fizetes.appendChild(adatSor("Áfa", ertekVagyHelyorzo(p.afa)));
    fizetes.parentNode.appendChild(mintaMegjegyzes());
  }

  var arMegj = $("[data-ar-megjegyzes]");
  if (arMegj && vanMintaAr) {
    arMegj.appendChild(document.createTextNode(" "));
    arMegj.appendChild(mintaSzoveg("A dőlt betűs árak mintaárak, a végleges árak később kerülnek a helyükre."));
  }

  var garazsSor = $("[data-garazs]");
  if (garazsSor) garazsSor.appendChild(ertekVagyHelyorzo(p.garazs, "[Ide kerül: hány gépkocsitároló és beálló van]"));

  var garazsAr = $("[data-garazs-ar]");
  if (garazsAr) {
    garazsAr.appendChild(document.createTextNode("Ár: "));
    garazsAr.appendChild(ertekVagyHelyorzo(p.garazsAr, "[Ide kerül: a gépkocsitároló és a beálló ára]"));
    if (mintaE(p.garazsAr)) garazsAr.parentNode.insertBefore(mintaMegjegyzes(), garazsAr.nextSibling);
  }

  var epites = $("[data-epites]");
  if (epites) {
    D.epites.forEach(function (f) {
      var allapot = f.allapot === "kesz" ? "Kész" : f.allapot === "folyamatban" ? "Folyamatban" : null;
      var li = elem("li", { class: f.allapot || "" }, [
        elem("strong", { text: f.nev }),
        allapot ? elem("span", { text: allapot + (f.datum ? " · " + f.datum : "") }) : helyorzoSzoveg("állapot megadandó"),
      ]);
      epites.appendChild(li);
    });
  }

  var muszakiPdf = $("[data-muszaki-pdf]");
  if (muszakiPdf) {
    muszakiPdf.appendChild(
      p.muszakiLeirasPdf
        ? elem("a", { href: p.muszakiLeirasPdf, class: "gomb", download: "", text: "Műszaki leírás letöltése (PDF)" })
        : elem("p", { class: "helyorzo helyorzo-sotet", text: "Ide kerül: a teljes műszaki leírás PDF-ben, letölthetően." })
    );
  }

  /* ---------- Értékesítő ---------- */
  var e = D.ertekesito;
  var ertekesito = $("[data-ertekesito]");
  if (ertekesito) {
    var foto = e.foto
      ? elem("img", { src: e.foto, alt: e.nev || "Az értékesítő", class: "ertekesito-foto", width: "88", height: "88" })
      : elem("img", { src: "kepek/helyorzo-kep.svg", alt: "", title: "Ide kerül: az értékesítő fotója", class: "ertekesito-foto", width: "88", height: "88" });
    ertekesito.appendChild(
      elem("div", { class: "ertekesito-kartya" }, [
        foto,
        elem("div", null, [
          e.nev
            ? mintaE(e.nev)
              ? elem("p", { class: "ertekesito-nev" }, [mintaSzoveg(e.nev.minta)])
              : elem("p", { class: "ertekesito-nev", text: e.nev })
            : helyorzoSzoveg("Ide kerül: az értékesítő neve"),
          elem("p", { text: "Értékesítés" }),
        ]),
      ])
    );
    // Mintaadatnál nincs hívható / levelező link
    var telLink = mintaE(e.telefon) || !e.telefon ? ertekVagyHelyorzo(e.telefon) : elem("a", { href: "tel:" + e.telefon.replace(/[^\d+]/g, ""), text: e.telefon });
    var mailLink = mintaE(e.email) || !e.email ? ertekVagyHelyorzo(e.email) : elem("a", { href: "mailto:" + e.email, text: e.email });
    ertekesito.appendChild(
      elem("dl", null, [
        adatSor("Telefon", telLink),
        adatSor("E-mail", mailLink),
        adatSor("Elérhető", ertekVagyHelyorzo(e.elerhetoseg)),
        adatSor("Bejárás", ertekVagyHelyorzo(e.bejaras)),
        adatSor("Helyszín", document.createTextNode(p.cim)),
      ])
    );
    ertekesito.appendChild(mintaMegjegyzes());
    // Mobil sáv: ha van telefonszám, az első gomb „Hívás” lesz
    if (e.telefon && !mintaE(e.telefon)) {
      var savElso = $("[data-mobil-sav] a");
      if (savElso) {
        savElso.textContent = "Hívás";
        savElso.href = "tel:" + e.telefon.replace(/[^\d+]/g, "");
      }
    }
  }

  /* ---------- Űrlap: kitöltött levelet nyit az értékesítőnek ---------- */
  var valaszto = $("[data-lakas-valaszto]");
  if (valaszto) {
    D.lakasok
      .filter(function (l) { return l.allapot !== "eladva"; })
      .forEach(function (l) {
        valaszto.appendChild(elem("option", { value: lakasNev(l), text: lakasNev(l) + " – " + szintNev(l.szint) + ", " + l.szobak + ", " + m2(l.terulet) }));
      });
    valaszto.appendChild(elem("option", { value: "Garázs / beálló / tároló", text: "Garázs / beálló / tároló" }));
    valaszto.appendChild(elem("option", { value: "Konstantin 27. (értesítés, ha biztos)", text: "Konstantin 27. – értesítést kérek" }));
  }
  var urlap = $("[data-urlap]");
  var urlapHiba = $("[data-urlap-hiba]");
  if (urlap) {
    urlap.addEventListener("submit", function (ev) {
      ev.preventDefault();
      urlapHiba.textContent = "";
      if (!urlap.checkValidity()) {
        var elso = $(":invalid", urlap);
        urlapHiba.textContent =
          elso && elso.type === "checkbox"
            ? "Kérjük, fogadja el az adatkezelési tájékoztatót."
            : "Kérjük, adja meg a nevét és egy érvényes e-mail címet.";
        if (elso) elso.focus();
        return;
      }
      if (!e.email || mintaE(e.email)) {
        urlapHiba.textContent =
          "Helyőrző: az értékesítő valódi e-mail címe még nincs megadva, ezért az üzenet most nem küldhető el.";
        return;
      }
      var f = urlap.elements;
      var torzs =
        "Név: " + f.nev.value + "\n" +
        "E-mail: " + f.email.value + "\n" +
        "Telefon: " + (f.telefon.value || "-") + "\n" +
        "Lakás: " + f.lakas.value + "\n" +
        "Bejárást kér: " + (f.bejaras.checked ? "igen" : "nem") + "\n\n" +
        (f.uzenet.value || "");
      window.location.href =
        "mailto:" + e.email +
        "?subject=" + encodeURIComponent("Érdeklődés – Konstantin 29., " + f.lakas.value) +
        "&body=" + encodeURIComponent(torzs);
    });
  }

  /* ---------- Galéria nagyító ---------- */
  var kepek = [
    { src: "kepek/konstantin-29-utcai-nezet.webp", cim: "Utcai nézet", alt: "A társasház látványterve az utcasarokról" },
    { src: "kepek/konstantin-29-legi-udvar.webp", cim: "Belső udvar és parkoló felülről", alt: "Légi látványterv a belső udvarról, a parkolóval és az erkélyekkel" },
    { src: "kepek/konstantin-29-legi-oldalrol.webp", cim: "A ház oldalról, felülről", alt: "Légi látványterv a házról oldalról, a környező utcákkal" },
    { src: "kepek/konstantin-29-legi-elolrol.webp", cim: "A ház elölről, felülről", alt: "Légi látványterv a ház utcai homlokzatáról" },
  ];
  var nagyito = $("[data-nagyito]");
  var nagyitoKep = $("[data-nagyito-kep]");
  var nagyitoFelirat = $("[data-nagyito-felirat]");
  var aktivKep = 0;
  function kepMutat(i) {
    aktivKep = (i + kepek.length) % kepek.length;
    nagyitoKep.src = kepek[aktivKep].src;
    nagyitoKep.alt = kepek[aktivKep].alt;
    nagyitoFelirat.textContent = kepek[aktivKep].cim + " · " + (aktivKep + 1) + " / " + kepek.length;
  }
  if (nagyito) {
    $$("[data-galeria]").forEach(function (b) {
      b.addEventListener("click", function () {
        kepMutat(Number(b.dataset.galeria));
        nagyito.showModal();
      });
    });
    $("[data-nagyito-bezar]").addEventListener("click", function () {
      nagyito.close();
    });
    $$("[data-nagyito-lapoz]").forEach(function (b) {
      b.addEventListener("click", function () {
        kepMutat(aktivKep + Number(b.dataset.nagyitoLapoz));
      });
    });
    nagyito.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") kepMutat(aktivKep + 1);
      if (ev.key === "ArrowLeft") kepMutat(aktivKep - 1);
    });
    // Érintéses lapozás
    var startX = null;
    nagyito.addEventListener("touchstart", function (ev) {
      startX = ev.touches[0].clientX;
    }, { passive: true });
    nagyito.addEventListener("touchend", function (ev) {
      if (startX === null) return;
      var dx = ev.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) kepMutat(aktivKep + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------- Süti-hozzájárulás és térkép ---------- */
  var SUTI_KULCS = "k29_suti_dontes"; // "mind" vagy "szukseges"
  var sutiSav = $("[data-suti-sav]");
  var terkep = $("[data-terkep]");
  var TERKEP_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2724.97543714275!2d20.19069107673552!3d47.17781077115372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474146cfd1502f69%3A0xc3c544fa9c647c22!2sSzolnok%2C%20Konstantin%20u.%2029%2C%205000!5e0!3m2!1shu!2shu!4v1710000000000!5m2!1shu!2shu";

  function dontes() {
    try {
      return localStorage.getItem(SUTI_KULCS);
    } catch (err) {
      return null;
    }
  }
  function terkepBetolt() {
    if (!terkep || $("iframe", terkep)) return;
    terkep.innerHTML = "";
    terkep.appendChild(
      elem("iframe", {
        src: TERKEP_URL,
        title: "A Konstantin utca 29. a Google Térképen",
        loading: "lazy",
        referrerpolicy: "no-referrer-when-downgrade",
        allowfullscreen: "",
      })
    );
  }
  if (sutiSav) {
    if (!dontes()) sutiSav.hidden = false;
    $$("[data-suti]", sutiSav).forEach(function (b) {
      b.addEventListener("click", function () {
        try {
          localStorage.setItem(SUTI_KULCS, b.dataset.suti);
        } catch (err) {}
        sutiSav.hidden = true;
        if (b.dataset.suti === "mind") terkepBetolt();
      });
    });
    $$("[data-suti-beallitas]").forEach(function (b) {
      b.addEventListener("click", function () {
        sutiSav.hidden = false;
        $("[data-suti]", sutiSav).focus();
      });
    });
  }
  if (dontes() === "mind") terkepBetolt();
  var terkepGomb = $("[data-terkep-betolt]");
  if (terkepGomb) terkepGomb.addEventListener("click", terkepBetolt);
})();
