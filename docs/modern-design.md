# Modern design: „Négy negyed”

A Csodabogár Fejlesztő Műhely weboldalának új megjelenése (2026-12). Az ügyfél azt kérte, hogy maga a design változzon meg, és legyen modernebb; az előző „elevated” réteg csak finomhangolás volt. Ez a dokumentum a modern réteg specifikációja, és mintatár a 2. fázishoz, amikor az aloldalakat is átépítjük.

- Stílus: `public/assets/css/modern.css` (a `site.css` UTÁN töltődik, az alapot felülírja és kiegészíti).
- Szkript: `public/assets/js/modern.js` (defer).
- Betöltés: `src/build/partials/head.html`, a „modern réteg” sor.
- Az `elevated.css` és az `elevated.js` a repóban maradt, de már nem töltődik be.
- A `site.css` és a `site.js` változatlan.

## 1. Alapelvek

1. **A katica négy negyede a rendszer.** A logó négy színe (piros, zöld, kék, sárga) nem szétszórt pöttyökként jelenik meg, hanem nagy, puha színblokkokként. A „katica-pötty” (`--m-bugdot`) egy négy negyedre osztott kör, ugyanabban a sorrendben, mint a logón (bal felső piros, jobb felső zöld, jobb alsó sárga, bal alsó kék). Ez a kis jel ismétlődik a címkék előtt, a szalagban és a lábléc szóképén. A főoldalon a négy számkártya együtt a katica páncélját adja ki: a külső sarkuk nagy ívű.
2. **Meleg krém alap, mélykék tinta.** A háttér `#FCF8F1`, a szöveg és a címsor `#15284B`. Fehér körvonal, vetett árnyék és telített alapszín-tömeg nincs.
3. **Nagy, nyugodt tipográfia.** Baloo 2 (800) nagy méretben, szoros betűközzel (-0.03em) és 1.0-1.05 sormagassággal. Nunito 500 a folyószövegre, 17-19 px között. Caveat csak rövid, kézzel írt jegyzetekhez (aláírás, képaláírás, mikroszöveg).
4. **Kevés, de nagy elem.** Az apró díszek helyett nagy, lekerekített (28-48 px) pasztell blokkok, maszkolt fotók és egy-két lebegő pirula vannak. A kockás füzetlap csak akcentus (a „Kedves Szülők” levélkártyán), a ragasztószalagos polaroid is csak egy helyen jelenik meg (Margaréta szobafotója).
5. **A katica a vezető.** A hero-ban berepül egy pontozott pályán, és leszáll a fotóra. Utána csak ott bukkan fel, ahol mond valamit: a levél fejében, a „Nem tudják, melyik a jó?” kártyán, a GYIK-nál és a CTA-blokkban.
6. **Nyugodt mozgás.** Egy összehangolt hero-belépő és halk görgetéses megjelenés van, folyamatos mozgás nincs (kivétel: a lassú szalag, amely csökkentett mozgásnál áll). Csak `transform` és `opacity` animálódik. JS nélkül és `prefers-reduced-motion` mellett is azonnal teljes az oldal.

## 2. Tokenek (pontos értékek, `modern.css` M0)

### Felületek és tinta
| Token | Érték | Szerep |
|---|---|---|
| `--m-cream` | `#FCF8F1` | lapalap (a `theme-color` is ez) |
| `--m-cream-2` | `#F5EEE2` | homok: halk blokk, helyőrző |
| `--m-paper` | `#FFFFFF` | kártya, kiemelt lap |
| `--m-ink` | `#15284B` | szöveg, címsor (13.5:1 a krémen) |
| `--m-ink-2` | `#4A5A7A` | másodlagos szöveg (6.9:1) |
| `--m-ink-3` | `#8A94A8` | csak dísz, szegély |
| `--m-line` / `--m-line-2` | `rgba(21,40,75,.12)` / `.22` | vonalak |

### A logó négy színe (erős / puha / halvány / mély)
| Szín | erős | puha (blokk) | halvány | mély (szöveg a puhán) |
|---|---|---|---|---|
| korall (piros) | `#F0553F` (gombhoz: `--m-coral-600` `#D23B26`) | `#FFDCD2` | `#FFEDE7` | `#8E2716` |
| zöld | `#43A857` | `#D2EBCF` | `#E8F4E4` | `#1D5A2E` |
| kék | `#3B82E6` | `#D6E8FB` | `#E8F1FD` | `#133F7E` |
| nap (sárga) | `#FFC83D` | `#FFE7A0` | `#FFF4D2` | `#6B4800` |

Kiegészítő programszínek: lila `#7B4CC2` / `#E5DCF7` / `#4E2F94`, víz `#1BA8B8` / `#CDEDE8` / `#0E5C60`, barack `#F2803A` / `#FFDEC9` / `#8A3A0C`.

### Programszínek
A `data-program="<slug>"` attribútum három változót állít be: `--m-prog`, `--m-prog-soft`, `--m-prog-deep`.

| Program | Szín |
|---|---|
| egyeni-fejlesztes | kék |
| iskolaelokeszites | nap |
| mozaik | lila |
| meresz-macska | barack |
| kutyas-foglalkozasok | víz |
| baratsagtabor | zöld |
| szulokonzultacio | korall |

A program-kártya háttere a puha, a címe a mély, a gomb a mély szín.

### Tipográfia
| Token | Érték |
|---|---|
| `--m-fs-hero` | `clamp(3rem, 1.75rem + 4.6vw, 5.5rem)`, 48-88 px |
| `--m-fs-h1` | `clamp(2.6rem, 1.7rem + 3.6vw, 4.75rem)`, aloldali hero |
| `--m-fs-h2` | `clamp(2.25rem, 1.6rem + 2.6vw, 3.875rem)`, 36-62 px |
| `--m-fs-h3` | `clamp(1.5rem, 1.25rem + 1vw, 2.125rem)` |
| `--m-fs-h4` | `clamp(1.25rem, 1.15rem + .45vw, 1.5rem)` |
| `--m-fs-lead` | `clamp(1.1875rem, 1.08rem + .45vw, 1.4375rem)` |
| `--m-fs-body` | `clamp(1.0625rem, 1rem + .25vw, 1.1875rem)` |
| `--m-fs-small` | `.9375rem` |

A címsorok betűköze `-.03em` (h1, h2), illetve `-.022em`, a sormagasság 1.02-1.05. A hero-cím betűköze `-.038em`.

A brief 104 px-es hero-felső határt engedett. 88 px-nél a cím 1440 px-en 4 sorban marad, és a CTA a hajtás fölött van, ezért ez lett a felső határ.

### Tér és forma
| Token | Érték |
|---|---|
| `--m-wrap` | `1240px` (tartalomszélesség) |
| `--m-gutter` | `clamp(18px, 4vw, 40px)` |
| `--m-inset` | `clamp(10px, 1.6vw, 24px)`: a színblokkok távolsága a képernyő szélétől |
| `--m-block-max` | `1440px` |
| `--m-section-y` | `clamp(3.5rem, 2.3rem + 4.6vw, 6.75rem)` |
| `--m-block-pad` | `clamp(3rem, 2rem + 4.5vw, 6.5rem)` |
| `--m-gap` | `clamp(12px, 1.4vw, 20px)` |
| Sugarak | `--m-r-sm` 14px, `--m-r-md` 22px, `--m-r-lg` 30px, `--m-r-block` `clamp(28px, 3.4vw, 48px)`, `--m-r-pill` 999px |

### Árnyék
Tintaszínű, rétegzett árnyék, csak ott, ahol valami tényleg lebeg:

- `--m-sh-1`: pirula, kicker
- `--m-sh-2`: címke, lebegő kártya
- `--m-sh-3`: nagy lebegő elem
- `--m-sh-photo`: maszkolt fotó

### Mozgás
| Token | Érték |
|---|---|
| `--m-ease-out` | `cubic-bezier(.16,1,.3,1)` (alap) |
| `--m-ease-inout` | `cubic-bezier(.65,0,.35,1)` (rajzolás) |
| `--m-ease-spring` | `cubic-bezier(.34,1.45,.64,1)` (pukkanás, gomb-kör) |
| Időtartamok | `--m-t-1` 160 ms, `--m-t-2` 320 ms, `--m-t-3` 640 ms, `--m-t-4` 1100 ms |

### Régi tokenek
A `site.css` régi tokenjei (`--krem`, `--navy`, `--fs-h2`, `--shadow-md`, ...) a modern értékekre mutatnak, ezért az aloldalak automatikusan az új alapot kapják.

## 3. Komponensek

### Elrendezés (M3)
- `.m-wrap`: középre zárt tartalom (`--m-wrap` + `--m-gutter`).
- `.m-section`: szakasz `--m-section-y` függőleges térközzel.
  - `--tight`: harmadnyi térköz.
  - `--flush` / `--flush-top`: térköz nélkül, illetve fele térközzel felül.
  - Ha a szakasz egy `.m-block`-ot tartalmaz, a térköz automatikusan kicsi.
- `.m-block`: nagy, lekerekített színblokk, `--m-inset` távolságra a képernyő szélétől, legfeljebb 1440 px széles.
  - Változatok: `--sky`, `--sun`, `--mint`, `--coral`, `--paper`, `--sand`, `--ink`, `--prog` (a programszín puha árnyalata).
- `.m-head`: szakaszfej (eyebrow + h2 + bevezető).
  - `--center`: középre zárt.
  - `--split`: kétoszlopos, a cím balra, a szöveg (`.m-head__text`) jobbra.
- `.m-split`: kétoszlopos szöveg + kép, 960 px felett. `--media-first`: a kép a jobb oldalra kerül, mobilon a szöveg elé.
- A régi `section--sky/cream/band/navy` és a `.prog-hero` automatikusan inset színblokká alakul.

### Fejléc és menü (M4)
- **Üveges kapszula.** A `.site-header__inner` lebegő, áttetsző kapszula (`backdrop-filter: blur + saturate`). Görgetéskor (`.is-scrolled`) alacsonyabb lesz és erősebb az árnyéka. Az aktív menüpont tinta pirula.
- **Fejléc-CTA.** Csak 720 px felett látszik; mobilon a lebegő alsó sáv viszi a CTA-t.
- **Mobil menü.** Teljes képernyős panel a kapszula alatt.
  - Nagy Baloo linkek nyíllal, az aktív oldal korall színű, mellette katica-pötty.
  - Alattuk a programok pirula-chipekként, programszínnel.
  - Legalul a két nagy gomb.

### Gombok (M5)
Kapszula forma, a jobb oldalán körben egy nyíl (`::after` a kör, `::before` a maszkolt nyíl).

- Hoverre a kör kissé megnő, a nyíl 3 px-et jobbra lép.
- Ha a gomb elején ikon (svg) van, nyíl nem kerül rá.
- Minden gomb legalább 48 px magas, a `--lg` változat 58 px.
- Változatok:
  - `--primary`: korall
  - `--secondary`: tinta körvonal, hoverre kitöltött
  - `--sun`
  - `--navy`
  - `--prog`: programszín, mély árnyalat
  - `--ghost`
  - `--lg`
  - `--block`: teljes szélesség
- `data-magnetic`: finom mágneses húzás egérrel (csak `pointer: fine` esetén). A főoldalon csak a fő CTA-kon van.
- `.text-link`: szöveglink nyílkörrel (pl. „Összes program részletesen”).

### Címkék és jelek (M6)
- `.eyebrow`: szakaszcímke katica-pöttyel. Nem csupa nagybetűs, és nem dőlt.
- `.m-pill` (`--green` / `--blue` / `--coral` / `--sun` / `--flat`): fehér pirula színes ponttal; tényekhez (pl. „10 éve Tatán”).
- `.m-tag`: lebegő fehér címke programszínű ponttal, fotó sarkán képaláírásnak.
- `.m-sticker` (= a régi `.badge-circle`): kör alakú matrica egy számmal és egy rövid felirattal (pl. „10 alkalom”).
- `.m-scribble`: Caveat kézírás, csak rövid jegyzethez.
- `.m-kicker`: a hero fölötti fehér kapszula hely-ikonnal.

### Kártyák (M7)
- `.m-card.m-card--program[data-program]`: programkártya puha programszínnel.
  - A DOM sorrendje: h3, p, `.m-card__top`, link. A `.m-card__top` (ikon + `.m-card__meta` pirulák) CSS `order`-rel kerül a kártya tetejére, így a képernyőolvasó a címmel kezd.
  - Hoverre a kártya 6 px-et emelkedik, az ikon elfordul, a nyíl jobbra lép.
- `.m-card--feature`: nagy kiemelt kártya fotóval (`.m-card__photo`).
- `.m-bento`: bento-rács.
  - 1080 px felett 12 oszlopos: a kiemelt kártya 6 oszlopot és 2 sort foglal, a többi 3 oszlopot, a 6. elemtől 4 oszlopot.
  - 720 px felett 2 oszlopos, alatta 1 oszlopos.
- `.m-card--ink`: tinta kártya (pl. „Nem tudják, melyik a jó?”).

### Fotók (M8)
- Maszkok:
  - `.m-mask.m-mask--blob`: organikus folt
  - `--arch`: boltív felül, lekerekített alj
  - `--squircle`: 28 %-os lekerekítés
  - A kép kitölti a maszkot (`object-fit: cover`), az árnyék `--m-sh-photo`.
- `.m-polaroid` + `.m-tape`: fehér keretes, döntött fotó ragasztószalaggal. Oldalanként legfeljebb 1-2 lehet.
- `.photo-placeholder`: szaggatott keretű homok helyőrző fényképezőgép-ikonnal.
- `.m-paper-grid`: a kockás füzetlap akcentusként, egy jegyzetkártyán.

### Számok, lépések, GYIK (M9)
- `.m-stats` / `.m-stat--coral|green|blue|sun`: nagy számkártyák.
  - A szám mérete a kártya szélességéből jön (`42cqi`), így a négyjegyű „1000” is elfér.
  - A „közel” előtag külön sorban áll, kisebb betűvel (`.m-stat__pre`).
  - A `modern.js` felszámolja a számokat. A képernyőolvasó a valódi számot kapja (`.visually-hidden`), a pörgő számláló `aria-hidden`.
- `.m-steps`: számozott lépéskártyák szaggatott összekötővel (4 oszlop, mobilon függőleges idővonal). Csak valódi sorrendnél használd.
- `.faq details`: tiszta GYIK.
  - Jobb oldalt kör alakú plusz jel (sárga), nyitva tinta „x”.
  - A nyitás és a csukás sima magasság-animáció (`modern.js`).
  - A `#hash` megnyitást a `site.js` kezeli.

### Szalag, CTA, lábléc (M10-M11)
- `.m-marquee`: tinta kapszula a hét program nevével és katica-pöttyökkel.
  - Lassan úszik (70 s körönként).
  - Áll, ha nem látszik, ha az egér rajta van, vagy csökkentett mozgásnál.
  - `aria-hidden`, mert a szöveg csak ismétlés.
- `cta-band` partial: napsárga blokk (aloldalon a program puha színe).
  - Bal oldalon a nagy cím és a két gomb.
  - Jobb oldalon a katica egy fehér korongon, beszédbuborékkal (mobilon a szöveg alá kerül).
  - A partial paraméterei (`title`, `text`, `btn_class`, `speech`, `icon`) változatlanok.
- `.m-footer`: nagy tinta blokk.
  - Négy oszlop.
  - Alul az óriás „Csodabogár” szókép (`17.6cqi`, a blokk szélességéhez igazítva, `aria-hidden`), a végén katica-pöttyel.
  - Görgetésre a szókép kiemelkedik a blokk aljából.
- `.mobile-cta`: lebegő üveges alsó sáv mobilon. Elrejtődik, amíg a hero vagy a CTA-blokk gombjai látszanak.

## 4. Mozgásrendszer (M15-M16)

### Kapuk
1. A `head.html` beágyazott szkriptje akkor adja a `html.m-motion` osztályt, ha nincs csökkentett mozgás. A hero-belépő csak e mellett fut, így JS nélkül azonnal teljes az oldal.
2. A `modern.js` a `html.m-reveal` osztályt adja; a görgetéses megjelenés csak e mellett rejti el előre az elemeket.
3. A scroll-driven részek `@supports (animation-timeline: view())` mögött vannak.

### Hero-belépő (egyszeri, összesen kb. 2.5 s)
1. A kicker emelkedik.
2. A cím szavai egyenként jönnek fel (`.w`, `--i` index, 60 ms lépés).
3. A sárga marker (`.m-mark`) a „csodabogár” alá rajzolódik, a korall ív (`.m-swash`) az „előbújjon” alá.
4. A lead és a gombok emelkednek.
5. A fotó (blob-maszk) beúszik.
6. A pirulák egyenként pukkannak, majd a „16 éves korig” matrica jön.
7. A katica a pontozott pályán berepül (`modern.js`, 2.5 s), és leszáll (`.is-landed`). Szűk nézetben vagy pálya nélkül egyszerűen beesik (`.is-drop`). Ha a szkript nem fut le, a katica 2.8 s után magától megjelenik.

### Görgetés közben
- `data-reveal` (`photo`, `fade` változat) és `data-reveal-stagger`: halk felúszás, 85 ms lépcsőzéssel.
- Ha egy elem betöltéskor már látszik, azonnal megjelenik (`.is-instant`).
- Scroll-driven:
  - a maszkolt fotók enyhe ráközelítése (`m-zoom`)
  - a számok felemelkedése
  - a lábléc szóképének kiemelkedése
- `data-parallax`: a hero pirulák finom parallaxa 720 px felett.

### Oldalváltás és csökkentett mozgás
- View Transitions: `@view-transition { navigation: auto }`. A régi oldal elhalványul, az új beúszik, a fejléc-kapszula helyben marad.
- `prefers-reduced-motion: reduce` mellett:
  - minden animáció és átmenet kikapcsol, a szalag áll;
  - a katica, a marker és az ív a végső állapotában látszik;
  - a parallax és a mágneses gomb nem fut.

## 5. Minták a 2. fázishoz (aloldalak)

1. **Aloldali hero.** `section.m-section` > `.m-block.m-block--prog` (programoldalon) vagy `--sky` (gyűjtőoldalon) > `.m-wrap.m-split`.
   - Bal oldal: eyebrow, h1 (`--m-fs-h1`), opcionálisan egy `.m-swash` egy kulcsszó alatt, lead, gombok.
   - Jobb oldal: egy fotó `.m-mask--blob` vagy `--arch` maszkban, 1-2 `.m-pill`, legfeljebb egy `.m-sticker`.
   - A hero-ban ne legyen polaroid-halom, és ne legyenek szétszórt díszek.
2. **Szakaszfej.** Mindig `.m-head` (vagy `--split`, ha hosszú a bevezető). Az eyebrow ne ismételje a címet.
3. **Tények.** A régi `.fact` lista helyett `.m-pill--flat` sor vagy egy `.m-card` 2x2-es rácsa.
4. **„Kinek ajánljuk?”** A pasztell idézetbuborék (`.m-voice[data-program]`) mintája a főoldalról.
5. **Lépések.** `.m-steps` egy `.m-block--sky` blokkban.
6. **Programkártyák.** `.m-bento` a `programok.html`-en (a `programok` szűrő a kártyákon marad).
7. **Galéria.** `.m-gallery` (lightbox: `[data-lightbox]` és `[data-lightbox-item]`, a `site.js` kezeli).
8. **CTA és lábléc.** A `cta-band` és a `footer` partial már modern, ezekhez nem kell nyúlni.
9. **Mozgás.** Szakaszonként egy `data-reveal`; listákon `data-reveal-stagger`. Új belépő animációt csak `html.m-motion` mögé tegyél.
10. **Szöveg.** A látható szöveg és az alt-ok nem változhatnak. Az ellenőrzés gépi szóösszevetéssel történik (lásd lent).

### Ami az aloldalakon most még régi (a 2. fázis feladata)
- A régi hero-kollázsok (polaroid-halmok, helyőrző-kupacok a `rolunk` és a `programok` oldalon) a modern alapon is a régi elrendezésben maradtak.
- A programoldali hero-kban még látszik néhány apró dísz: nap, sátor, szív, bögre (`prog-hero` díszek).
- A `rolunk` hero-címe két méretet kever („Egy műhely, ahol / a gyerek lehet önmaga”).
- A `kutyas-foglalkozasok` oldalon mobilon a „10 alkalom” matrica rálóg a polaroid aláírására.
- A régi `.card`, `.fact` és `.check-list` csak finom igazítást kapott (M14), szerkezetük régi.

## 6. Ellenőrzés

```bash
python3 src/build/build.py
CHROMIUM_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome python3 src/build/test_site.py   # 0 hibás nézet
node --test tests/*.test.js
```

- A szövegegyezést a HEAD-hez képest egy szkript ellenőrizte. Látható szavak, alt-ok és `mark.todo` title-ök: mind a 15 oldalon azonos.
- A főoldalon csak a sorrend változott: a hero képaláírása a pirulák elé került.
- Új szöveg csak `aria-hidden` díszben van: a szalag programnevei és a lábléc „Csodabogár” szóképe.
- Eltávolítva csak üres alt-ú díszítő képek lettek (felhők, mancsok, szívek, papírrepülő, virág).

## 7. Visszavonás

- **Gyors kikapcsolás.** A `src/build/partials/head.html` „modern réteg” sorát töröld, majd futtasd a buildet. Ekkor csak a `site.css` és a `site.js` marad.
  - Figyelem: a fejléc, a lábléc, a CTA-blokk és a főoldal szerkezete már a modern osztályokra épül. A modern.css nélkül ezek olvashatók maradnak, de nem a régi képet adják.
- **Pontos visszaállás az elevated állapotra.** A git-előzményből állítsd vissza a partialokat és a főoldal forrását, majd futtasd a buildet:
  ```bash
  git checkout <a modern réteg előtti commit> -- src/build/partials src/build/pages/index.html
  python3 src/build/build.py
  ```
  A régi head-sor (ezt hozza vissza a checkout):
  ```html
  <link rel="stylesheet" href="assets/css/elevated.css"><script>matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.add("el-motion")</script><script src="assets/js/elevated.js" defer></script>
  ```
- A `modern.css` és a `modern.js` törölhető, ha már semmi nem tölti be.
