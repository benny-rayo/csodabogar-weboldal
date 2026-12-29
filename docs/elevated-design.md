# Elevated design: „A Csodabogár füzet”, csiszolt változat

Állapot: mind a 15 oldal kész, 2026-12-29 óta ez a fő változat és a nyilvános demó (a `claude/elevated-design` ág beolvadt a fejlesztési ágba).
Fájlok: `public/assets/css/elevated.css`, `public/assets/js/elevated.js`, `public/assets/svg/kabala-repulo-solo.svg`,
módosítva: `src/build/partials/head.html` (egy sor), `footer.html`, `cta-band.html`, `src/build/pages/index.html`.

## 1. Elvek

1. A füzet marad: kockás lap, fehér körvonalas matrica-címsor, ragasztószalagos polaroid, égkék sáv, felhő, katica, kézírás. Nem új stílust kap az oldal, hanem a meglévőt gondosabban kivitelezzük.
2. Kevesebb hangerő, több mélység: a telített színfoltok helyett halvány tónusok mély szöveggel; a hideg, kék árnyékok helyett többrétegű, meleg (barna) árnyékok; a kockás vonal halványabb, hogy szöveg mögött ne zajongjon.
3. Egy emlékezetes pillanat: a hero. A katica egyszer végigrepül a kirajzolódó szaggatott pályán, és leszáll a fotóra. Minden más mozgás csendes, rövid és csak egyszer fut le.
4. Minden mozgás kiegészítés. JS nélkül, csökkentett mozgásnál és nyomtatásban is teljes, kész oldal látszik.
5. Visszafordítható: a teljes réteg egyetlen sorral kikapcsolható (lásd a 7. részt).

## 2. Tokenek (elevated.css, E0)

### Színek
| Token | Érték | Szerep |
|---|---|---|
| `--krem` | `#FAF4E8` | füzetlap alap (változatlan) |
| `--feher` | `#FFFCF7` | „fehér lap” szakaszok, meleg törtfehér (korábban tiszta fehér); a kártyák `#fff`-e így kiemelkedik |
| `--racs` | `#E0EDF0` | kockavonal, halványabb |
| `--racs-eros` | `#CFE3E9` | lapos kártya kerete |
| `--tinta` / `--tinta-2` | `#3B2416` / `#6B4A36` | szöveg |
| `--navy` / `--navy-900` | `#143C8C` / `#0E2A63` | címsor, másodlagos gomb, lábléc |
| `--piros` | `#E2302A` | matrica-címsor |
| `--piros-600` | `#CF2C24` | fő gomb (fehér szöveggel 5.2:1) |
| `--piros-700` | `#BE231C` | kis piros szöveg (eyebrow) |
| `--piros-900` | `#8C1A13` | fő gomb pereme |
| `--sarga` / `--sarga-perem` | `#FFD23F` / `#B98600` | napsárga gomb és pereme, aláhúzás |
| `--zold-700`, `--kek-700` | `#26762F`, `#1C64C0` | pill-szöveg |
| `--wash-kek/-zold/-sarga/-piros/-turkiz/-lila/-narancs` | `#EAF3FC` `#EAF5E6` `#FFF4D6` `#FDECE9` `#E3F4F5` `#F1EBFA` `#FFEFE4` | halvány tónusok pillekhez, ikonkörökhöz |
| `--eg-felso/-kozep/-also` | `#B2DEF9` → `#D2EDFC` → `#EDF8FF` | égkék sáv háromlépcsős átmenete |

### Típusskála (clamp, 390 és 1440 px között folyékony)
| Token | Érték | px |
|---|---|---|
| `--fs-body` | `clamp(1.0625rem, 1.02rem + .2vw, 1.1875rem)` | 17 → 19 |
| `--fs-lead` | `clamp(1.125rem, 1.04rem + .42vw, 1.3125rem)` | 18 → 21 |
| `--fs-h4` | `clamp(1.1875rem, 1.1rem + .4vw, 1.4375rem)` | 19 → 23 |
| `--fs-h3` | `clamp(1.375rem, 1.22rem + .7vw, 1.875rem)` | 22 → 30 |
| `--fs-h2` | `clamp(1.875rem, 1.4rem + 2.1vw, 3rem)` | 30 → 48 |
| `--fs-h1` | `clamp(2.375rem, 1.55rem + 3.7vw, 4.5rem)` | 38 → 72 |
| hero címsor | `clamp(2.375rem, 1.5rem + 3.6vw, 4.375rem)` | 38 → 70 |
| `--fs-hand` | `clamp(1.375rem, 1.25rem + .55vw, 1.75rem)` | 22 → 28 |
Sormagasság: szöveg 1.62, címsor 1.04-1.15. Sorhossz: `--measure: 62ch`. Fontok változatlanok: Baloo 2, Nunito, Caveat.

### Térköz (8-as rács)
`--s-1` 8 · `--s-2` 16 · `--s-3` 24 · `--s-4` 32 · `--s-5` 40 · `--s-6` 48 · `--s-7` 64 · `--s-8` 80 · `--s-9` 96 · `--s-10` 128 px.
Szakasz: `--section-y: clamp(4.5rem, 2.75rem + 5.5vw, 8rem)` (72 → 128 px). Oldalmargó: `--gutter: clamp(16px, 4.2vw, 40px)`.

### Sugarak (hierarchia szerint, nem mindenhol ugyanaz)
`--r-xs` 3 (polaroid) · `--r-sm` 10 (menüpont) · `--r-md` 16 (GYIK) · `--r-lg` 24 (kártya) · `--r-xl` 32. A füzetlap-kártya kutyafül-sarkot kap (`4px 4px 20px 4px`), a bizalmi címkék kézzel vágottat (`6px 9px 7px 10px`).

### Árnyékok (többrétegű, meleg barna: rgba(59,36,22,…))
- `--sh-1`: `0 1px 1px /.05, 0 2px 6px -2px /.10` (lapos elemek, GYIK zárva)
- `--sh-2`: `0 1px 2px /.06, 0 6px 14px -6px /.14, 0 18px 32px -18px /.16` (kártya)
- `--sh-3`: `0 2px 3px /.06, 0 12px 24px -10px /.18, 0 32px 56px -28px /.22`
- `--sh-4`: `0 3px 6px /.07, 0 18px 34px -12px /.22, 0 48px 80px -36px /.28` (programkártya hover)
- `--sh-photo`, `--sh-photo-lift`: polaroid nyugalomban és emelve.
A régi `--shadow-sm/md/lg` tokenek ezekre mutatnak, így minden oldal megkapja.

### Mozgás
| Easing | Érték | Mire |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | megjelenés, emelkedés |
| `--ease-out-expo` | `cubic-bezier(.16,1,.3,1)` | hero belépő, menü |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` | rajzolódás, repülés |
| `--ease-soft` | `cubic-bezier(.45,.05,.35,1)` | lebegés |
| `--ease-spring` / `--ease-spring-soft` | `cubic-bezier(.34,1.56,.64,1)` / `(.3,1.35,.55,1)` | pattanás, leszállás, kártya emelés |

Időtartamok: `--t-press` 90 ms · `--t-hover` 220 ms · `--t-lift` 380 ms · `--t-reveal` 720 ms · `--t-draw` 1100 ms. Lebegés 8 s, felhővonulás 38 s.

## 3. Komponensek

- **Papír**: az egész oldalon finom papírszemcse (`body::after`, rögzített SVG-zaj, 9% alfa, kattintást átenged). Kockás lap halványabb vonallal; a hero (és az aloldali hero) tetején puha fény. Egymás alatti kockás szakaszok nem kapnak fényt, mert az illesztésnél csíkot rajzolna.
- **Fejléc**: 68 px (mobil) / 80 px (asztali). 24 px görgetés után `is-scrolled`: 60 / 66 px, áttetsző, homályos háttér, a logó 88%-ra kicsinyedik. A magasságváltozást margin egyenlíti ki, így semmi nem ugrik (CLS 0). Menüpont: hoverre kézzel rajzolt hullámos aláhúzás rajzolódik ki balról; az aktív oldal piros aláhúzást kap (a régi pill-keret helyett). Mobil menü: lefelé nyíló panel, a tételek lépcsőzetesen (40 ms) úsznak be.
- **Gombok** („tapintható matrica-gomb”): nincs keret, helyette árnyékverem: belső fénycsík felül, szilárd perem (`--btn-depth` 4 px), lágy vetett árnyék. Hover: 2 px-t emelkedik, a perem 6 px. Lenyomás: 3 px-t süllyed, a perem 1 px (90 ms). Nincs elforgatás. Fő gomb: piros átmenet `#DB3A31 → #C9281F`, perem `#8C1A13`. Másodlagos: fehér, 2.5 px belső navy gyűrű, navy perem. Napsárga: `#FFDA5A → #FFC928`, perem `#B98600`. Magasság legalább 52 px (nagy: 58 px).
- **Matrica-címsor**: vékonyabb fehér körvonal (`.118em`, korábban vastagabb), `paint-order: stroke`. A mélységet három `drop-shadow` adja: hajszálnyi meleg él, halvány navy perem, lágy árnyék. A korábbi sáros barna árnyék megszűnt.
- **Kézzel rajzolt aláhúzás** (`.hand-underline`): sárga, kétvonalas SVG egy kulcsszó alatt; a hero-ban kirajzolódik.
- **Eyebrow**: Caveat, mélyebb piros (`--piros-700`), -1.5°.
- **Pill / címke**: tömör színfolt helyett halvány tónus, mély színű szöveg, színpötty (ha nincs ikon), 1.5 px belső tónusos gyűrű. A hero bizalmi címkéi papírcímkék: kézzel vágott sarok, apró dőlés.
- **Polaroid**: 3 px sugár, `--sh-photo`, a kép körül 1 px finom keret; hoverre 4 px emelés és `--sh-photo-lift`.
- **Ragasztószalag**: áttetsző (60%), szálas textúra és fényes sáv, hajszálnyi árnyék. Változatok: alap sárga, `--blue`, `--green`, `--pink`.
- **Kártya**: tiszta `#fff` a törtfehér lapon, 24 px sugár, `--sh-2`. Füzetlap-kártya: halványabb rács, kutyafül-sarok.
- **Programkártya**: a 10 px-es színes felső sáv helyett fentről lefutó halvány programszín és 5 px-es belső perem. Hover: 6 px emelés, -0.35° dőlés, `--sh-4`, az ikon egyet ugrik (760 ms). A meta-címkék tónusos gyűrűt kapnak.
- **Statisztika**: vékonyabb körvonal, a szám alatt kézzel húzott hullámvonal, a számok között szaggatott elválasztó (≥900 px). A számok egyszer felszámolnak (10, közel 1000, 10, 7).
- **Idézet**: kézírásos sárga „ jel a kártya felső szélén, lágyabb buborékfarok. A helyőrző kártya szaggatott keretes.
- **GYIK**: fehér, finom keretes tételek, a nyitott tétel kék keretet és `--sh-2`-t kap, az összegzés hoverre meleg hátteret. Nyitás és zárás animált magassággal (Web Animations), az ikon záráskor azonnal visszafordul.
- **Lépések**: a körök radiális fényes átmenetet és fehér gyűrűt kapnak; a pálya megjelenéskor kirajzolódik (asztalin vízszintesen, mobilon függőlegesen).
- **CTA-sáv**: jobb felső fényfolt, a felhők parallaxszal, a papírrepülő pályája balról „rajzolódik”.
- **Lábléc**: radiális kiemelés a navy háttéren, papírszél (deckle) elválasztó a cikcakk helyett, programlinkek sárga aláhúzással hoverre, 480 px alatt egy oszlop. Mobilon a lábléc adja az alsó sáv helyét (nincs krémszínű csík a lap alján).
- **Mobil alsó sáv**: üveges tálca; elbújik, amíg a hero vagy a CTA-sáv gombjai látszanak. A logika a `site.js` 12. részében van (közös a két változatban), az elevated csak a kinézetet adja. A CTA-sáv szövege mobilon csak áttűnik (nem emelkedik), különben a sáv villanna.
- **Programoldal hero (≥1024 px)**: a tények két oszlopban, a kerek ikon a visszalink sorában, így a fő gomb a hajtás fölé kerül. Mobilon a gombok alatt csendes „Hívom” sor (`hero-tel` partial), a fejlécben 1140 px fölött telefonszám.
- **Elválasztók**: organikusabb hullám, generált tépett papírszél, papírszél a lábléc tetején. A kockás szakaszba vezető elválasztók kockásak maradnak.
- **Főoldal hero**: polaroid-legyező (két hátsó kép `-7°` és `+6.5°`, elöl a fő fotó `-2°`), rögzített 560:500 arányú dobozban, így a repülési pálya együtt skálázódik. Mögötte halvány égkék folt. A „Minden egy beszélgetéssel indul.” kézírásos jegyzet kis nyíllal a gombok felé. Mobilon a gombok egymás mellett, a lead kisebb, a hero kb. 880 px (korábban kb. 1150 px).
- **Főoldal további részei**: fájdalompont-kártyákon szaggatott elválasztó a „segíthet” sor fölött; a Margó-kártya füzetmargó-vonalat kap; a programok szakaszfeje két oszlopos (≥1024 px); a galéria mozaikja 6 px fehér fotókeretet és apró dőléseket kap a lekerekített dobozok helyett.

## 4. Mozgásrendszer

| Mozgás | Hol | Időzítés | Feltétel |
|---|---|---|---|
| Hero belépő | kicker, címsor szavanként (55 ms lépcső), lead, gombok, jegyzet, címkék | 700-900 ms, 40-720 ms késleltetés | CSS, egyszer |
| Aláhúzás rajzolódik | „előbújjon.” | 900 ms, 900 ms után | CSS |
| Fotólegyező kinyílik | hero | 1000-1200 ms, rugós | CSS |
| Repülés | katica a szaggatott pályán, a pálya vele együtt rajzolódik | 2400 ms, kb. 1.1 s után, egyszer | JS, ≥900 px, nincs reduced motion |
| Leszállás, lebegés | katica | rugós 700 ms, utána 6.5 s lebegés | JS + CSS |
| Görgetéses megjelenés | `[data-reveal]` | 720 ms (fotó 900 ms), 18 px, lépcső 80 ms (max 6) | JS + IntersectionObserver, egyszer |
| Számolás | statisztika | 1100 / 1600 ms, ease-out | JS, egyszer |
| Parallax | `[data-parallax]` felhők | görgetéssel, legfeljebb ±36 px | JS, ≥720 px |
| Égkék felhő-mélység | `.section--sky` felhői | görgetéshez kötött | CSS `animation-timeline: view()`, ahol támogatott |
| Oldalváltás | minden oldal | 200 ms ki, 380 ms be, a fejléc helyben | CSS View Transitions |
| Mikrointerakciók | gomb, kártya, polaroid, menü, GYIK | 90-380 ms | CSS |

Szabályok: csak `transform` és `opacity` animál (a GYIK-nál a magasság rövid WAAPI-animáció). Ami betöltéskor már látszik, az azonnal látszik (`is-instant`), nem villan. Csökkentett mozgásnál: nincs parallax, nincs repülés, nincs oldalváltás-animáció, a megjelenés azonnali, a pálya és a katica készen áll. JS nélkül semmi nem rejtőzik el.

## 5. Mi NEM változik

- A szövegek egyetlen betűje sem (a főoldalon csak markup: szavanként `span.w`, díszítő elemek, attribútumok).
- A fontok, a logó, a négy logószín, a programok színkódja (`data-program`).
- Az oldalszerkezet, a navigáció, az űrlap, a jogi oldalak, a JSON-LD, a sitemap.
- A `site.css` és a `site.js` (a két változatban azonos; az elevated réteg csak felülír és kiegészít).
- A programoldalak és más aloldalak forrása (csak a globális réteg hat rájuk).
- Nincs külső kérés, CDN vagy könyvtár; minden saját fájl.
- Egytémás, világos design.

## 6. Minták a többi oldalhoz (2. fázis)

- **Görgetéses megjelenés**: `data-reveal` egy elemre (`data-reveal="photo"` fotóra, `data-reveal="fade"` csak áttűnés), vagy `data-reveal-stagger` a szülőre (a gyerekei lépcsőzetesen jönnek; értéke átadható: `data-reveal-stagger="photo"`). A hero-ba ne tegyél, ott a CSS-belépő fut.
- **Csak az elevated réteggel látszó díszítés**: `class="… el-only" hidden` (és `aria-hidden="true"`). A site.css alatt rejtve marad, így a visszavonás tiszta.
- **Kézzel rajzolt aláhúzás**: `<span class="hand-underline">szó<svg class="hand-underline__svg el-only" hidden viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M7 18C60 12 118 9 176 11.5S262 19 293 13" pathLength="1"/></svg></span>`.
- **Parallax**: `data-parallax="0.12"` … `"0.3"` dekor elemre (felhő). A drift/float animációval összeadódik.
- **Kétoszlopos szakaszfej**: `section-head section-head--split`, benne `<div class="section-head__title">` (eyebrow + h2) és a bevezető bekezdések.
- **Számolás**: a `.stat__num` számait a JS automatikusan felszámolja; nem kell attribútum.
- **Címkék**: `pill pill--green|blue|red|teal|purple|orange|sun|prog`; ikonnal a pötty elmarad.

## 7. Hogyan értékeld / hogyan vond vissza

**Értékelés**
1. `python3 src/build/build.py`, majd nyisd meg a `public/index.html`-t (vagy a Vercel előnézetet) 1440 és 390 px szélességben.
2. Nézd meg a hero első 3 másodpercét: a címsor szavanként beúszik, az aláhúzás kirajzolódik, a fotók legyezőben kinyílnak, a katica végigrepül a pályán és leszáll.
3. Görgess végig lassan: a szakaszok egyszer, csendesen jelennek meg, a számok felszámolnak, a GYIK simán nyílik.
4. Kapcsold be a rendszerben a „Mozgás csökkentése” beállítást: minden azonnal, készen látszik.
5. Összehasonlító kép a régi és az új főoldal felső részéről: `/tmp/claude-0/s/101641873897/scratchpad/elevated-index-osszehasonlitas.png` (ideiglenes hely).
6. Tesztek: `python3 src/build/test_site.py` (0 hibás nézet) és `node --test tests/*.test.js`.

**Visszavonás**
- Teljes: töröld a `src/build/partials/head.html` „elevated réteg” sorát, majd `python3 src/build/build.py`. Az `el-only` díszítések rejtve maradnak, a `data-reveal` és `data-parallax` attribútumok hatástalanok, a szöveg és a szerkezet ugyanaz.
- Részleges: az `elevated.css` blokkjai (E0-E14) egymástól függetlenek; egy blokk törlése csak azt a részt állítja vissza. A mozgás az `elevated.js` egyes moduljainak törlésével kapcsolható ki (a fájl elején a modullista).
- Git: a réteg előtti utolsó állapot a `ceec320` commit.
