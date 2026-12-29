# AI-wiki: Csodabogár weboldal

A projekt „emlékezete”. Minden munkamenet ezzel kezd (a `CLAUDE.md` után), és ezzel zár (frissítés, lásd 9.).
`CLAUDE.md` = szabályok. Ez a fájl = állapot, miértek, tanulságok, napló.

**Ne olvasd végig.** Először csak a 0., 6. és 7. részt olvasd el, a többit csak akkor, ha a feladathoz kell. Fejezetlista: `grep -n "^## " docs/AI-WIKI.md`, egy fejezet: `sed -n '/^## 5\./,/^## 6\./p' docs/AI-WIKI.md`.

---

## 0. Térkép: miről hol olvass

| Téma | Hol |
|---|---|
| Szabályok (szöveg, design, technika) | `CLAUDE.md` |
| Hol tart most a projekt, mi a következő | ez a fájl, 6. és 7. |
| Hogyan épül fel (build, űrlap, adatbázis, CI) | ez a fájl, 3. |
| Miért döntöttünk így | ez a fájl, 4. (táblázat, dátum szerint) |
| Ismert buktatók | ez a fájl, 5. |
| Munkamód: subagentek, kontextus spórolása | ez a fájl, 1. |
| Margaréta változtatási kérései (2026. okt., e-mail + PDF) | `docs/valtoztatasok-2026-10.md` |
| Hiányzó / ellenőrizendő tartalom (automatikus, a cetlikből) | `docs/hianyzo-adatok.md` |
| Margó válaszai a kérdőívre és a beépítés állapota soronként | `docs/valaszok-margo-2026-12.md` |
| Kérdőív Margónak (143 kérdés, sorszámmal; válaszok beépítése innen) | `docs/kerdesek-margonak-2026-12.md`; a kiküldött Word: `_margonak/` (gitignore), generátor: `src/kerdoiv/` |
| Design-változatok: elevated és modern (mellékágakon) | ez a fájl, 6.; `docs/elevated-design.md`, `docs/modern-design.md` a saját águkon |
| Fotók: melyik kép hol van, honnan jött, mi vár engedélyre | `docs/fotok.md` |
| Margaréta eredeti fotói (nincs a repóban, gitignore) | `_foto-eredeti/` (újra letölthető a Gmailből, az üzenet-id-k a `docs/fotok.md` B) részében) |
| Élesítés lépései (GitHub, Supabase, Resend, Vercel, domain) | `README.md` |
| Egy oldal szövege | `src/build/pages/<slug>.html` (a `public/` generált, ne szerkeszd) |
| Közös fejléc / lábléc / CTA-sáv | `src/build/partials/` |
| Stílus, JS | `public/assets/css/site.css` (új CSS a végére), `public/assets/js/site.js` |
| Űrlap-függvény, tesztjei | `api/kapcsolat.js`, `tests/kapcsolat.test.js` |
| Vercel-projekt adatai | ez a fájl, 6. |
| „Elevated” design-réteg (2026-12-29 óta ez a fő változat): spec, minták | `docs/elevated-design.md`; réteg: `public/assets/css/elevated.css`, `public/assets/js/elevated.js` |

---

## 1. Munkamód (kötelező): subagentek, kontextus spórolása

A felhasználó kérése (2026-12-07): **subagentekkel dolgozunk, hogy a fő munkamenet kontextusa ne teljen meg.**

- **A fő munkamenet koordinál**, a nagy olvasnivalót és a sok fájlt érintő munkát subagent végzi (pl. PDF/e-mail kiolvasása, oldalankénti szövegcserék, képfeldolgozás, átfogó ellenőrzés). A subagent egy rövid jelentést ad vissza, a részletek fájlba kerülnek (pl. `docs/`), nem a beszélgetésbe.
- **Egy subagent = egy jól körülhatárolt rész**, pl. egy oldal (`src/build/pages/<slug>.html`). Párhuzamosan futók ne szerkesszék ugyanazt a fájlt; a közös fájlokat (partials, `site.css`, wiki) egyetlen ügynök vagy a fő munkamenet kezeli.
- **A subagent nem commitol és nem futtat teljes buildet párhuzamosan** (a build a teljes `public/`-ot írja): legfeljebb a saját oldalát buildeli (`python3 src/build/build.py <slug>`). A teljes build, a tesztek, a wiki és a commit a fő munkamenet dolga a végén.
- **A brief legyen önálló:** cél, pontos fájlok, a vonatkozó szabályok (`CLAUDE.md` szövegírási része), mit NE csináljon, és milyen rövid jelentést várunk.
- **Spórolós olvasás:** fájlból csak a szükséges részt (grep, `sed -n`, Read offset/limit), a wikiből csak a kellő fejezetet. Nagy, generált fájlt (`public/*.html`, `docs/hianyzo-adatok.md`) ne olvass végig, keress benne.
- **A wiki is legyen spórolós:** pontokba szedve, rövid sorokkal, „hol keresd” hivatkozásokkal. Részletes listák külön fájlba (`docs/...`), ide csak a hivatkozás.

---

## 1b. Gyorsindítás új munkamenethez

1. `CLAUDE.md` → ennek a fájlnak a 0., 6., 7. része → a feladathoz szükséges fejezet.
2. Ha tartalmat kell pótolni: `docs/hianyzo-adatok.md` és `docs/valtoztatasok-2026-10.md`.
3. Munka közben: szöveg a `src/build/pages/` alatt → `python3 src/build/build.py` → tesztek → commit + push.
4. Tesztek:
   ```bash
   python3 src/build/build.py
   node --test tests/*.test.js
   python3 src/build/test_site.py          # Playwright kell; meglévő Chromiummal: CHROMIUM_PATH=/út/chrome
   ```
   Elvárás: 0 hibás nézet, minden API-teszt zöld, és a build után a `git diff` csak a szándékolt változást mutatja.
5. A munka végén: **frissítsd ezt a fájlt** (lásd 9. rész).

---

## 2. A projekt egy bekezdésben

A tatai Csodabogár Fejlesztő Műhely (Píri Margaréta, „Margó”, pszichológus és gyógypedagógus) weboldala, 5-16 éves gyerekek szüleinek. Megrendelő: Benedek (RAYO Marketing), Margaréta fia. A cél egy meleg hangú, játékos oldal, amiről a szülő időpontot kér. Az oldal statikus, a Vercel hostolja, a kapcsolati űrlap egy Vercel-függvényen át a Supabase-be ment, és e-mailt küld Margarétának (Resend). Tervezett domain: `tataifejlesztes.hu` (a régi oldal domainje, a Google ismeri).

---

## 3. Az egész logikája (architektúra)

```
src/build/pages/*.html  ─┐
src/build/partials/*.html ┼─ build.py ──► public/*.html, sitemap.xml, robots.txt ──► Vercel (statikus)
public/assets/svg/*.svg ─┘           └─► docs/hianyzo-adatok.md (sárga cetlik listája)

böngésző űrlap ──POST /api/kapcsolat──► api/kapcsolat.js (Vercel függvény)
                                          ├─► Supabase REST: kapcsolat_uzenetek tábla (service_role kulccsal)
                                          └─► Resend: értesítő e-mail Margarétának (reply_to = szülő e-mailje)
```

- **Build:** `src/build/build.py`, csak Python standard könyvtár. Jelölők: `@include` (partial + `{{param|alap}}`), `@icon` (ui-*.svg inline), `@svg` (díszítő SVG inline). Utómunka: korosztály-tartományok (pl. 6-10) nem törhetnek sort (`span.nowrap`), aktív menüpont (`aria-current`), JSON-LD abszolút URL-ek, canonical/og a `SITE_URL`-ből, a 404-es oldal gyökér-relatív linkjei, hivatkozás-ellenőrzés (hiányzó asset = hiba).
- **Kész oldalak:** a `public/` mappa **commitolva van**, a Vercelen nincs build (`vercel.json`: üres build/install, output `public`, `cleanUrls`).
- **Űrlap-függvény:** `api/kapcsolat.js`, külső npm-csomag nélkül (`fetch`). Szerveroldali validálás, honeypot (`weboldal` mező) + időzítés (2,5 mp-nél gyorsabb kitöltés = bot, ilyenkor álsikert ad vissza). Ha a Supabase-mentés hibázik, az e-mail akkor is kimegy, hogy a jelentkezés ne vesszen el.
- **Adatbázis:** egyetlen tábla (`supabase/migrations/...kapcsolat_uzenetek.sql`). RLS be van kapcsolva, és **nincs nyilvános policy**: böngészőből (anon kulccsal) senki nem ír és nem olvas, csak a függvény a service_role kulccsal. Margaréta a Supabase Table Editorban látja az üzeneteket, az `allapot` oszlopot (uj / visszahivva / lezarva) kézzel állítja.
- **Sárga cetlik:** `<mark class="todo">`. A `site.js` előnézeten (localhost, *.vercel.app, claude) mutatja, saját domainen automatikusan elrejti. A `docs/hianyzo-adatok.md` ezekből készül.
- **Tesztek:** `tests/kapcsolat.test.js` (validálás, botszűrés, handler-ágak, mockolt fetch-csel); `src/build/test_site.py` (Playwright: minden oldal 1440 és 390 px-en, konzolhiba, 4xx/5xx, vízszintes túlcsordulás, lightbox, űrlap, másolás gomb; képernyőképek a `_screens/` mappába).
- **CI:** `.github/workflows/ci.yml` minden pushnál: build → a `public/` és a `docs/hianyzo-adatok.md` naprakész-e → API-tesztek → böngészős teszt.

---

## 4. Döntésnapló

Formátum: dátum · döntés · miért. Újat a táblázat végére írj.

| Dátum | Döntés | Miért |
|---|---|---|
| 2026-11-05 (1. chat) | Statikus HTML + saját mini Python build, nem keretrendszer | Kicsi oldal, nincs szükség Reactra/Next-re; függőség nélkül bárhol fut, a kész HTML egyszerűen hostolható és olvasható. |
| 2026-11-05 (1. chat) | Vercel függvény + Supabase + Resend az űrlaphoz | Ingyenes szinten elég; a Supabase-ben visszakereshetők az üzenetek, az e-mail azonnal szól. |
| 2026-11-05 (1. chat) | RLS be, policy nélkül; csak service_role ír | Gyerekekről szóló érzékeny adat: a böngészőből semmilyen hozzáférés ne legyen. |
| 2026-11-05 (1. chat) | Supabase régió: Frankfurt (EU) | GDPR. Az adatkezelési tájékoztató is ezt állítja, ezért élesítéskor ellenőrizni kell. |
| 2026-11-05 (1. chat) | Fontok self-hostolva (Baloo 2, Nunito, Caveat) | GDPR (nincs Google Fonts-hívás), és mert a Fredoka/Comic Neue nem tud ő/ű betűt. |
| 2026-11-05 (1. chat) | „Csodabogár füzet” design, egytémás világos | Gyerekes, játékos, de a szülőnek szóló, nyugodt hangulat. Tudatos döntés, sötét mód nincs. |
| 2026-11-05 (1. chat) | Hiányzó adat helyén sárga cetli, nem kitalált szöveg | Nem találunk ki tényt; Margaréta előnézeten látja, mi hiányzik; élesen a cetli automatikusan rejtett. |
| 2026-11-05 (2. munkamenet) | A zip egyetlen commitját történettel együtt importáltuk a GitHub-repóba | Megmarad az eredeti szerző és állapot, a változások visszakövethetők. |
| 2026-11-05 (2.) | A `public/` commitolva marad, a Vercelen nincs build | A Vercel build-környezetében nem kell Pythonra hagyatkozni; ami a repóban van, pontosan az megy ki. A CI ellenőrzi, hogy a `public/` friss-e. |
| 2026-11-05 (2.) | `SITE_URL` a build.py-ban (alap: `https://tataifejlesztes.hu`) | A canonical, og:url/og:image, JSON-LD és sitemap abszolút URL-t igényel; domainváltáskor egy helyen kell átírni. |
| 2026-11-05 (2.) | Jogi oldalak (adatkezelési tájékoztató, impresszum) tervezetként, cetlikkel | Élesítés feltétele (gyermekekről szóló adatot gyűjtünk). A hiányzó jogi adatokat nem találtuk ki; szakértői átnézés kell. |
| 2026-11-05 (2.) | Az oldal sütimentes, nincs analitika | Így nem kell sütisáv, és a tájékoztató egyszerű. Ha analitika kerül be, a tájékoztatót és ezt a sort is frissíteni kell. |
| 2026-11-05 (2.) | A belső linkek `.html` végűek maradtak | Helyi előnézet `python -m http.server`-rel így működik; a Vercel `cleanUrls` 308-cal átirányít, a canonical a tiszta URL. Később átírható, ha számít a plusz átirányítás. |
| 2026-11-05 (2.) | npm-script neve `build:pages`, nem `build` | A Vercel a `build` nevű scriptet automatikusan futtathatná, pedig ott nincs build. |
| 2026-11-05 (3.) | `docs/hianyzo-adatok.md` automatikusan a cetlikből, minden buildnél | Egy helyen látszik minden hiányzó adat, mindig naprakészen, a pontos oldalszöveggel együtt. Kézi lista elavulna. |
| 2026-11-05 (3.) | AI-wiki (`docs/AI-WIKI.md`), kötelező olvasni/frissíteni | Új chat ne induljon nulláról: legyen meg a logika, a döntések és a tanulságok. |
| 2026-12-07 (4.) | Vercel-projekt a GitHub-repóhoz kötve (Antal csapat), demó a `csodabogar-weboldal.vercel.app` címen | A felhasználó kérte a demó kirakását; a Git-kapcsolat miatt minden push automatikusan frissíti. |
| 2026-12-07 (4.) | Javaslat: Vercel-védelem csak az előnézeti linkekre, az éles vercel.app link legyen nyilvános (még NINCS átállítva) | A demót Margarétának Vercel-fiók nélkül kell megnyitnia. Az átállítást az AI-ügynök jogosultsági rendszere biztonsági beállításként letiltotta, ezért a felhasználó dönt róla. |
| 2026-12-07 (4.) | `X-Robots-Tag: noindex, nofollow` minden `*.vercel.app` címre (`vercel.json`) | A félkész, cetlis demó ne kerüljön be a Google-be; a saját domainre nem vonatkozik. |
| 2026-12-07 (5.) | Merész Macska: **10 éves kortól** (korábban 12) | Margaréta későbbi e-mailjei (E6, E8) háromszor is 10-et írnak. `CLAUDE.md` tény frissítve, minden oldalon átírva (meta, JSON-LD is). |
| 2026-12-07 (5.) | Margaréta töredékes/ellentmondó kéréseinél alapértelmezett értelmezés + sárga cetli, nem visszakérdezés | Haladni kellett; a döntések visszafordíthatók, a cetlik miatt Margaréta látja őket. Lista: `docs/valtoztatasok-2026-10.md` „Nem érthető” + „Végrehajtás állapota”. |
| 2026-12-07 (5.) | Ha két e-mail ellentmond, a későbbi érvényes (pl. E9 felülírja E7-et a Rólunk oldalon) | Margaréta menet közben pontosított. |
| 2026-12-07 (5.) | Egyéni fejlesztés: bekerült Margaréta eszközös mondata | Az ügyfél kifejezett kérése felülírja a „ne legyen aprólékos eszközfelsorolás” stílusszabályt (egy mondat, nem lista). |
| 2026-12-07 (5.) | Klára kikerült a csapatból; az idővonalon, a partnercsíkban és az idézetnél cetlivel marad | Margaréta csak a csapatból kérte törölni; a többi előfordulásról ő döntsön. |
| 2026-12-07 (5.) | A „Kedves Szülők...” blokk nem került be külön blokként, csak egy mondata a Kapcsolat bevezetőjébe | Nincs egyértelmű helye: a CTA-sáv minden oldalon közös. |
| 2026-12-07 (5.) | A csak e-mailben lévő, félbeszakadt MOZAIK-bekezdés kimaradt | Nem derül ki, mi lett volna a folytatása; ne találjunk ki tartalmat. |
| 2026-12-07 (5.) | **Felismerhető gyerekarc nem kerül ki szülői engedély nélkül**; ahol lehet, arcmentes kivágás | Gyerekek személyes adata, Margaréta is kérte (MOZAIK). Engedélyre váró képek: `docs/fotok.md` E). |
| 2026-12-07 (5.) | A valódinak látszó AI/stock gyerekképek (`gyerekek-kezek-csillag`, `gyerekek-zafirral`) törölve, helyükre Margaréta fotói | Valódi műhely, valódi Zafír hitelesebb; AI-gyerek egy fejlesztő műhely oldalán félrevezető. Az AI-illusztrációk (`ceruzas-fiu`, `mozaik-kor-*`) maradnak. |
| 2026-12-07 (5.) | Fotók: csak webp a repóban (`public/assets/img/foto/<slug>-700/-1400.webp`, EXIF nélkül, felnagyítás nélkül), az eredetik gitignore-olt `_foto-eredeti/` mappában | Kis méret, nincs GPS-adat a nyilvános képekben, az eredetik a Gmailben megvannak. |
| 2026-12-07 (5.) | Főoldal teteje: rövid bemutatkozó szöveg; Margó hosszú felsorolása a „Programjaink” bevezetőjébe került | A felhasználó kérte: a nagy cím alatt a szülő pár másodpercig olvas. Margónak megerősítésre elküldve (kérdésdokumentum). |
| 2026-12-07 (5.) | Vercel-védelem átállítva `preview`-ra, a demó nyilvános | A felhasználó kifejezetten kérte, hogy Margó is lássa (a 4. munkamenetben még az ő döntésére vártunk). |
| 2026-12-12 (6.) | Az árak kiírhatók (szülőkonzultáció 25 000 Ft, egyéni 8 500 Ft/alkalom, Merész Macska 12 000 Ft/alkalom, kutyás 6 000 Ft/50 perc); a többi programnál nincs ár | Margó a kérdőívben megadta (K-11). `CLAUDE.md` frissítve. Ami nincs megadva, azt nem találjuk ki. |
| 2026-12-12 (6.) | „Kihagyni!” / „Nem” válasz = a rész törlése | Margó így jelezte, mit nem akar az oldalon (pl. kutyás higiénia, allergia, tábori lovarda, Facebook-idézetei). |
| 2026-12-12 (6.) | Üres válasz = a cetli marad, a gyerekarcos képek (az egy engedélyezett kivételével) nem kerülnek ki | Ne találjunk ki tényt; engedély nélkül nincs gyerekarc. |
| 2026-12-12 (6.) | Kapcsolat oldalon Margó hangja egyes szám első személy | Margó kérte (KA-11: „segítségére leszek”). A GYIK közös válaszai többes számban maradtak; ha az egész oldalt egyes számba akarja, külön kérni. |
| 2026-12-12 (6.) | A `hianyzo_adatok.py` a HTML-kommentekben lévő minta-cetliket nem számolja | A MOZAIK forráskommentje hamis tételeket adott a listába. |
| 2026-12-12 (7.) | Az „elevated” design külön mellékágon (`claude/elevated-design`) készül, a fő ág és Margó demója érintetlen | A felhasználó kérte: ha nem tetszik, nem használja. A Vercel külön előnézeti linket ad az ágnak (csak bejelentkezéssel látható). |
| 2026-12-12 (7.) | Az elevated kinézet külön réteg: `elevated.css` + `elevated.js`, a `head.html` egy sora tölti be; a `site.css`/`site.js` változatlan | Könnyű értékelni és visszavonni; a mozgás progresszív kiegészítés (JS nélkül és reduced motion mellett teljes, statikus oldal). Szöveg egy betű sem változott. |
| 2026-12-07 (5.) | Végzettséglista jelölése egységes: `<span class="creds__text">cím <small>részlet</small></span>` (Főoldal + Rólunk) | Két agent eltérő CSS-t írt ugyanarra; egy jelölés, egy szabály. |
| 2026-12-29 (8.) | Egy „Törlendő!” válasz ugyanannak az állításnak minden előfordulására vonatkozik | F-9 (diszkréció) és E-5 („mikor látszik eredmény”) több oldalon és a JSON-LD-ben is szerepelt. Kivétel, amit Margó külön jóváhagyott: MM-6 „köztünk marad”, KA-4 „csak én olvasom”. |
| 2026-12-29 (8.) | Az alapítvány neve: „Csigabiga Mozgás- és Képességfejlesztő Alapítvány” | Margó így írta le a KU-3 válaszában (korábban „Csiga-Biga” állt az oldalon). Nyilvános forrást nem találtunk, élesítés előtt rákérdezni. |
| 2026-12-29 (8.) | Gyerekarc a docx-ből kiszedett képeken: kivágva vagy elmosva; a kutyás csoportkép (FE-2) maradhat | Csak a FE-2-re írta Margó, hogy van szülői engedély. |
| 2026-12-29 (8.) | Az időpontkérő gomb mindenhol piros; a programszín csak ikonon, címkén, „Részletek” gombon | A szülő egy színt tanuljon meg. Designer-javaslat, a felhasználó előre jóváhagyta az ilyen javításokat. |
| 2026-12-29 (8.) | Telefonszám minden szélességen az első képernyőn: fejléc (gép), hero „Hívom” sor (tablet, mobil), alsó sáv | A cél a hívás. Az alsó sáv elbújik, ahol a hero, a CTA vagy az űrlap gombja látszik; a logika egy helyen él: `site.js` 12. rész. |
| 2026-12-29 (8.) | Görgetés-animáció: a repülő katica pöttyös vonalat rajzol a margóban (1280 px-től), alatta a fejléc élén sétál | A felhasználó kérte, „ami hozzáillik a stílushoz”. Tartalmat nem takarhat, ezért az útvonal a valódi elrendezésből számolódik. Önálló rész: `site.js` 13. és a `site.css` katica-blokkja, egyben kivehető. Csökkentett mozgásnál nincs. |
| 2026-12-29 (8.) | A galéria számlálója és nagyított nézete csak a valódi képeket veszi, a fotóhelyek a végén vannak | A „24 kép” félrevezető volt, 11 közülük üres fotóhely. |
| 2026-12-29 (8.) | Az elevated változat a fő változat és a nyilvános demó | A felhasználó döntése („Legyen a feljavított”). A `claude/elevated-design` beolvadt a fejlesztési ágba. A korábbi kinézet utolsó állapota: `ceec320` commit, onnan visszaállítható. |

---

## 5. Tanulságok, buktatók

- **Playwright verzió vs. böngésző:** a pip-ből frissen telepített Python Playwright más Chromium-revíziót vár, mint ami a gépen van. Megoldás: `CHROMIUM_PATH=/opt/pw-browsers/chromium-XXXX/chrome-linux64/chrome python3 src/build/test_site.py` (a teszt ezt támogatja). CI-ben `python -m playwright install --with-deps chromium`.
- **404-es oldal relatív linkjei:** a Vercel a 404-et bármilyen mély útvonalon (`/a/b/c`) kiszolgálja, ott a relatív `assets/...` eltörne. Ezért a 404 gyökér-relatív linkeket kap (`ROOT_RELATIVE` a build.py-ban).
- **Noindex oldalnak nem kell canonical:** a 404-ről a build kiveszi a canonical és og:url sort (`NOINDEX`).
- **JSON-LD:** a forrásban relatív (`#csodabogar`, `programok.html`), a build abszolútra írja. Az `@id`-k (pl. `https://tataifejlesztes.hu/#csodabogar`) oldalakon átívelően ugyanazt az entitást jelölik.
- **Sötét háttéren a link:** a láblécben a linkek fehérek (`.site-footer a:not(.btn)`); új link a láblécbe ezért külön stílus nélkül jó.
- **Évszám a láblécben:** buildkor kerül bele (`{{year}}`). Januárban egy build + commit kell, különben a CI jelzi, hogy a `public/` elavult.
- **A GitHub-repó üres volt, nincs `main` ág:** az első push a fejlesztési ágat tette alapértelmezetté. A Vercel élesítéshez `main` kell (vagy a Vercelben a production branch átállítása).
- **Push figyelmeztetés:** `fatal: expected 'acknowledgments'... proceeding anyway` a proxy miatt jön, a push ettől sikeres. `git ls-remote origin`-nal ellenőrizhető.
- **A Vercel új projektjei alapból védettek** (Vercel Authentication, `all_except_custom_domains`): a `*.vercel.app` link bejelentkezést kér. Demóhoz a projekt `ssoProtection` beállítását `preview`-ra kell tenni (vagy saját domain kell). Ezt az AI-ügynök nem állíthatja át magától (a jogosultsági rendszer letiltja): a felhasználó teszi meg a Vercel felületén, vagy kifejezetten engedélyezi.
- **A felhőkonténerből a `*.vercel.app` nem érhető el curl-lel** (proxy). Ellenőrzéshez a Vercel MCP `web_fetch_vercel_url` eszköze használható.
- **A Vercel az üres `installCommand`-ot is lefuttatja** (`npm install`, „up to date”): ártalmatlan, mert nincs függőség.
- **Szövegírás:** hosszú gondolatjel (– —) tilos, a szülőket magázzuk. Új szöveg után: `grep -rn "–\|—" src/build docs`.
- **Hangfelvételből jövő kérések:** a felhasználó gyakran diktál, a leirat torz lehet. Írd le, hogyan értelmezed a kérést, és ha nem egyértelmű, kérdezz vissza.
- **Párhuzamos oldal-agentek és a közös CSS:** az agentek nem írnak a `site.css`-be, hanem a scratchpadba (`css-<csoport>.css`), a fő munkamenet fűzi hozzá. Így nincs ütközés, de ha két agent ugyanazt a komponenst érinti, a fő munkamenetnek össze kell hangolnia (lásd `.creds__text`).
- **Teljes build agent közben:** ha egy agent `python3 src/build/build.py`-t futtat (pl. partial változott), az összes `public/*.html` újraíródik, a még dolgozó agentek félkész oldalaival együtt. Részcommitnál ezért csak a kész agent saját fájljait add hozzá (pathspec), ne `git add -A`-t.
- **Fotós agent:** kontaktlapokkal (PIL, sok kép egy JPG-n) nézzen, ne egyenként, így a kontextus kicsi marad. A Gmail-csatolmányok között vannak „(1)” végű duplikátumok, és ugyanaz a kép több levélben is jöhet.
- **Gmail-csatolmány letöltés:** `mcp__Gmail__download_gmail_attachment` (ToolSearch-csel töltendő be); az üzenet-id-k a `docs/fotok.md`-ben.
- **Az ügyfél töredékes kérései:** először egy subagent kigyűjti tételenként (Hol / Mit kér / Teendő / Bizonytalan) egy `docs/` fájlba, a végrehajtók csak a saját soraikat olvassák (`sed -n`). Ez sok kontextust spórolt.
- **Kérdőív-kör (docx oda-vissza):** a kérdések sorszámot kapnak (K-1, R-3...), a docx-generátor a repóban van (`src/kerdoiv/`), a visszaküldött fájlból python-docx-szel sorszám szerint kinyerhetők a válaszok (`docs/valaszok-...md`). A subagentek az awk-mintával csak a saját soraikat olvassák. Egy válasz gyakran több oldalt érint (ár, Klára, végzettség): a közös tényeket a briefben előre ki kell emelni, és a fő munkamenetnek a csoportok közötti hatásokat (pl. ugyanaz az idézet több oldalon) ellenőriznie kell.
- **Párhuzamos agentek közös CSS-fájllal (7. munkamenet):** mindegyik a saját scratchpad-CSS-ébe ír, teszteléshez ideiglenesen `/* TMP-X START/END */` blokkba másolja az `elevated.css` végére, és utána kitörli. A fő munkamenet fűzi be a végleges blokkokat. Ha egy agent már kész, a másik még dolgozik, a kész rész git-plumbinggal commitolható úgy, hogy a félkész TMP-blokk ne kerüljön be (`git hash-object -w` a HEAD + kész CSS fájlra, majd `git update-index --cacheinfo`). A programoldal-sablon közös rétegeinél a sorrend számít (C-K a B-K előtt).
- **Python-szkripttel szerkesztett wiki:** szerkesztés után mindig `grep -n "^## "`, hogy egy rossz szeletelés ne vágja le a fájl végét (6. munkamenetben megtörtént, git-ből helyreállítva).
- **Válaszkör után tételes audit kell:** a 2. körben egy független agent a decemberi válaszokat is végignézte, és 11 olyat talált, ami kimaradt vagy csak félig volt beépítve („kihagyni” válasz mellett megmaradt lépés, JSON-LD-ben maradt kérdés). Minden kérdőív-kör végén a teljes listát kell összevetni az oldallal, ne csak az újakat.
- **Docx-be ágyazott fotók:** a `word/media/` alatt eredeti méretben kiszedhetők; a sorhoz tartozó képet a `document.xml` kapcsolati azonosítója adja meg (a képszámozás a visszaküldött fájlban eltolódik).
- **Inline `.nowrap` span flex dobozban külön elemmé válik** (szétesett pipás lista, „6-10 év” jelvény, `summary`). A `build.py` `NO_WRAP_TAGS` listája ezért tartalmazza a `summary`-t is.
- **Fehér kocka a teljes oldalas képernyőképen:** a `loading="lazy"` + `decoding="async"` képek a Playwright fullPage képén üresek lehetnek. Valódi görgetéssel kell ellenőrizni, mielőtt hibának vesszük.
- **Gyorsítótár:** az `assets/` egy hétig a böngészőben marad (`vercel.json`), ezért a build a CSS- és JS-hivatkozásokra tartalomfüggő `?v=` jelölést tesz (`bust_cache`). CSS- vagy JS-módosítás után ezért mindig kell build, különben a CI elavult `public/`-ot jelez. Képet csere esetén új néven kell feltenni.
- **Két ág, egy tartalom:** előbb a fő ág (`claude/determined-volta-vmsoax`), utána merge a modernbe. A `public/*.html` ütközéseit a build írja felül, csak a `src/` ütközéseit kell kézzel feloldani.

---

## 6. Jelenlegi állapot (2026-12-29, 8. munkamenet vége)

- 15 oldal kész: főoldal, programok + 7 programoldal, rólunk, galéria, kapcsolat, adatkezelési tájékoztató, impresszum, 404.
- **Két változat, azonos tartalommal:**
  - `claude/determined-volta-vmsoax`: a feljavított (elevated) változat, ez a nyilvános demó. A `claude/elevated-design` ág tartalma ide beolvadt, külön már nem kell fejleszteni.
  - `claude/modern-design`: teljes újratervezés; a főoldal és a közös elemek készek, a többi oldal a felhasználó döntésére vár (`docs/modern-design.md`, azon az ágon).
- **Margó 2. kérdőív-köre beépítve** mindhárom ágba (111/143 kitöltött sor; `docs/valaszok-margo-2026-12.md`, soronként állapottal), és a decemberi válaszok hiányosságai is pótolva.
- **Valódi fotók** (`docs/fotok.md`): a 2. körben 6 új kép a docx-ből, ideiglenes minőségben. A jó minőségű eredetiket a felhasználó kéri el.
- Tesztek zöldek mindhárom ágon (30/30 nézet, 6/6 API-teszt). Két független tesztkör és egy designer-átnézés a jelenlegi és az elevated változaton.
- Kód: `github.com/benny-rayo/csodabogar-weboldal` (még nincs `main`).
- **Demó a Vercelen, nyilvános:** https://csodabogar-weboldal.vercel.app (csapat „Antal” / `antal1`, projekt `csodabogar-weboldal`, id `prj_hr9kj9YbfT4lonYcqj4xEiOQRAu3`). A mellékágak előnézete Vercel-bejelentkezést kér (`ssoProtection: preview`), megosztó link 23 órára kérhető. `noindex` fejléc a vercel.app címeken. Minden push új verziót tesz ki.
- **Az űrlap a demón nem küld:** nincs Supabase-projekt, a Resend-fiók üres (nincs domain, nincs API-kulcs), nincsenek Vercel-környezeti változók.
- **Elevated design:** mind a 15 oldal átdolgozva (finomított tokenek, meleg rétegzett árnyékok, legyezős polaroid-hero-k, repülő katica, kézi aláhúzások, görgetéses megjelenés, felszámoló számok, View Transitions). Tesztek zöldek (30/30, 6/6).
- Tartalom: 10 hiányzó adat és 5 ellenőrizendő pont (`docs/hianyzo-adatok.md`), ebből 3 a fejlesztőé (jogi átnézés, Supabase-régió, DPA) és 1 az élesítés dátuma.

---

## 7. Következő lépések

1. **Modern változat** (`claude/modern-design`) többi oldala: csak ha a felhasználó külön kéri.
2. **Margó maradék kérdései** (`docs/hianyzo-adatok.md`, üres sorok: K-7, K-10, F-5, F-6, R-7, I-2, KU-2, SZ-5): első alkalom hossza/díja, szülői vélemények engedéllyel, tábor korosztálya és 2027-es dátuma, Zafír kora, gyerekarcok.
3. **Fotók:** a 6 új kép jó minőségű eredetije (FK-2, FN-1, FK-11, FK-13, FK-14, FK-16); a FE-1 helyére ígért kép nem volt a docx-ben; a még hiányzó képek (FK-1, FK-3...FK-10, FK-12, FK-15, FK-17, FK-18). A FK-16-ot az új eredetinél is meg kell vágni.
4. **Benedektől:** a Google Cégprofil értékelő linkje (Margó szerint ő tudja).
5. **Rákérdezni Margónál:** az alapítvány pontos írásmódja (Csigabiga); a kutyás oldalon a „Mese, zene, mozgás” lépéshez kér-e egy mondatot.
6. Űrlap: Supabase-projekt (Frankfurt) + migráció; Resend: domain hitelesítés + API-kulcs; Vercel-környezeti változók (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `NOTIFY_EMAIL`, `FROM_EMAIL`). A felhasználó jóváhagyására vár.
7. `main` ág létrehozása (PR a fejlesztési ágból), és a Vercelben a production ág átállítása `main`-re.
8. Jogi: élesítési dátum beírása, szakértői átnézés, DPA-k.
9. Domain (`tataifejlesztes.hu`) bekötése, régi URL-ek átirányítása, Search Console + sitemap.
10. Apróság: a `.steps--stairs` és `.stairs-cat` CSS már sehol nincs használva, törölhető.

---

## 8. Munkanapló

Legújabb alul. Minden munkamenet egy bejegyzés: mit kértek, mit csináltunk, mi maradt nyitva.

### 2026-11-05 · 1. chat (repó nélkül)
- Claude-ügynökök sima chatben készítették az oldalt, zipben adták át. A folyamat részletei nem maradtak meg; ami tudható, a kódból, a `CLAUDE.md`-ből és a README-ből derül ki.
- Eredmény: 12 oldal, design-rendszer, űrlap + Vercel-függvény + Supabase-migráció, tesztek, kérdéslista Margarétának.

### 2026-11-05 · 2. munkamenet (GitHub, élesítés előkészítése)
- Kérés: a zipből GitHub-projekt, befejezés, hogy Vercellel és Supabase-zel hostolható legyen.
- Az eredeti commit importálva; alapállapot: minden teszt zöld.
- Új: adatkezelési tájékoztató, impresszum, 404, `SITE_URL` (canonical, og, JSON-LD), sitemap.xml, robots.txt, GitHub Actions CI, `CHROMIUM_PATH` a teszthez, README és CLAUDE.md frissítés.
- Nyitott: `main` ág, Vercel/Supabase létrehozása (a felhasználó jóváhagyására vár).

### 2026-11-05 · 3. munkamenet (hiányzó adatok, AI-wiki)
- Kérés (diktálva): gyűjtsük össze, mit kell Margarétának megadnia vagy megerősítenie; vezessünk AI-wikit a munkáról, döntésekről, tanulságokról.
- Új: `src/build/hianyzo_adatok.py` → `docs/hianyzo-adatok.md` (oldalanként, szakaszonként, a cetli melletti oldalszöveggel; a technikai/jogi tételek külön), a build és a CI része. Ez a wiki, és a `CLAUDE.md` szabálya a vezetésére.

### 2026-12-07 · 4. munkamenet (állapotfelmérés, demó a Vercelen)
- Kérés: hol tart a projekt, és tegyük ki a demót a Vercelre (a felhasználó e-maileket is küldeni fog a projektről).
- Állapot: a repó a 3. munkamenet végén hagyott állapotban volt, Vercel-projekt még nem létezett.
- Új: Vercel-projekt (`csodabogar-weboldal`, Antal csapat) a GitHub-repóhoz kötve, két sikeres deploy; `noindex` a vercel.app címekre (ellenőrizve, a 404 és a tiszta URL-ek is működnek).
- A Vercel-védelem átállítását a jogosultsági rendszer letiltotta, ezért a demó-link még bejelentkezést kér.
- Nyitott: a védelem átállítása (felhasználó); az űrlap nem működik a demón (nincs Supabase és nincsenek környezeti változók); `main` ág; a felhasználó e-mailjei még nem érkeztek meg.

### 2026-12-07 · 5. munkamenet (Margaréta októberi kérései, valódi fotók)
- Kérés: subagentekkel, kontextust spórolva dolgozzunk (CLAUDE.md + wiki 1. rész); a wiki pontokba szedve mutassa, hol mit keress; építsük be Margaréta kéréseit (PDF + „weboldal 1” Gmail-szál, okt. 2-4.), jól megfogalmazva; a fotókat cseréljük, ahol jól néznek ki, és mondjuk meg, ahol nem.
- Kigyűjtés: egy subagent a PDF-ből és a 10 e-mailből megírta a `docs/valtoztatasok-2026-10.md`-t (tételenként, 14 „Nem érthető” ponttal).
- Végrehajtás: 5 párhuzamos oldalcsoport-agent (A főoldal + partialok, B rólunk, C programok + egyéni + iskola, D MOZAIK + Merész Macska, E kutyás + tábor + szülő + galéria + kapcsolat) és 1 fotós agent (letöltés, értékelés, webp, `docs/fotok.md`, majd elhelyezés). A fő munkamenet: CSS összefésülés, teljes build, tesztek, commitok.
- Eredmény: minden szöveges kérés beépítve vagy cetlivel jelölve; 26 valódi fotó 47 helyen; az AI-gyerekképek törölve; Merész Macska 10 éves kortól mindenhol.
- Utána: főoldal tetején rövidebb szöveg (a felhasználó kérte); kitölthető kérdőív Margónak (docx, 143 kérdés, a 12 legfontosabb elöl), a sorszámos markdown-párja a `docs/`-ban.
- Nyitott: Margaréta megerősítései (7. rész 2. pont), engedélyek a gyerekarcos képekhez, Vercel-védelem, Supabase, `main` ág.

### 2026-12-12 · 6. munkamenet (Margó kérdőív-válaszainak beépítése)
- Kérés: Margó visszaküldte a kitöltött kérdőívet (nem mindent töltött ki), építsük be.
- Kinyerés: a docx táblázataiból sorszám szerint → `docs/valaszok-margo-2026-12.md` (98/143 válasz).
- Végrehajtás: 6 párhuzamos subagent (A főoldal + partialok, B rólunk, C programok + egyéni + iskola, D MOZAIK + Merész Macska, E kutyás + tábor + szülő + galéria + kapcsolat + 2 fotó, F jogi oldalak), közös brief a scratchpadban. A fő munkamenet: CLAUDE.md (árak, programadatok), R-2/R-3 hatások más oldalakon, teljes build, tesztek, állapot a válaszfájlba, wiki, commitok.
- Eredmény: a cetlik száma 64+53-ról 11+10-re csökkent.
- Nyitott: lásd 7. rész.

### 2026-12-12 · 7. munkamenet (elevated design a mellékágon)
- Kérés: „elevated” ráncfelvarrás (modernebb, szebb, animáltabb, a vibe és a közönség megtartásával) külön ágon, hogy a jelenlegi projektbe ne szóljon bele.
- 1. fázis: design-vezető subagent auditált, megírta a `docs/elevated-design.md` specet, elkészítette az `elevated.css`/`elevated.js` réteget, a partialokat és a főoldalt mintaoldalnak.
- 2. fázis: 3 párhuzamos subagent (A rólunk + galéria + kapcsolat + jogi + 404; B programok + egyéni + iskola + szülő; C mozaik + macska + kutyás + tábor), közös brief a scratchpadban, CSS scratchpad-fájlokban; a fő munkamenet fűzte be és commitolta csoportonként.
- Eredmény: 15 oldal, teljes teszt 0 hibás nézet, 6/6 API-teszt, szöveg változatlan. Push: `claude/elevated-design`, Vercel-előnézet.

### 2026-12-29 · 8. munkamenet (Margó 2. kérdőív-köre, fotók, tesztkörök, designcsomag)
- Kérés: Margó újra visszaküldte a kérdőívet, új válaszokkal és beágyazott fotókkal. Mindent egyenként építsünk be mindkét változatba, a képeket szedjük ki a docx-ből, a végén ellenőrizzük vissza, kattintsuk végig, nézzük meg designer szemmel, és a javaslatokat magunktól építsük be.
- Beépítés: 14 új vagy módosult válasz és 6 fotó; egy független audit a teljes kérdőívet is összevetette az oldallal, 11 korábbi hiányt pótoltunk.
- Ellenőrzés: változatonként külön tesztelő (nem az építő), két körben; egy designer-átnézés 15 tétellel, mind beépítve.
- Fontosabb designváltozások: mobilon Margó portréja a szöveg elé kerül, telefonszám az első képernyőn minden szélességen, egységes piros főgomb, a programoldalak főgombja a hajtás fölött, galéria valódi képekkel elöl, új kivágás a kutyás oldal hero-képén.
- Menet közbeni kérés: görgetés-animáció. Elkészült a katica (döntésnapló). 1280 px alatt a katica alsó fele kb. 14 px-t a fejléc alá lóg, ez szándékos. Safariban és Firefoxban nem néztük.
- Ágak: a jelenlegi, az elevated és a modern is frissült. A végén a felhasználó az elevated változatot választotta, ez lett a nyilvános demó.
- Nyitott: lásd 7. rész.

---

## 9. Hogyan frissítsd ezt a fájlt

Minden munkamenet végén, a commit előtt:
1. **Munkanapló:** új bejegyzés (dátum, sorszám, rövid cím): mit kértek, mit csináltunk, mi maradt nyitva.
2. **Döntésnapló:** minden nem magától értetődő döntés egy sorban, a *miérttel* együtt. Ha egy korábbi döntést felülírunk, a régi sor marad, és az új sor hivatkozik rá.
3. **Tanulságok:** ami időt vitt el, vagy amibe a következő munkamenet is belefutna.
4. **Jelenlegi állapot** és **Következő lépések:** írd át, hogy a valóságot mutassák.
5. Ha a szabályok változtak (szövegírás, technika), az a `CLAUDE.md`-be megy, ide csak a döntés és az oka.

Tömören, pontokba szedve írj, a kód részleteit ne másold ide (azok a kódban és a kommentekben vannak). Hosszú listát külön `docs/` fájlba tegyél, és a 0. térképre vedd fel. A cél: egy új munkamenet a 0., 6., 7. részből 2 perc alatt értse, hol tartunk, és tudja, hol keressen tovább.
