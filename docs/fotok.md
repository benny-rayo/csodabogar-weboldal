# Fotók: leltár, értékelés, elhelyezési javaslat

Készült: 2026-12-07, fotós subagent, 1. fázis (csak előkészítés és javaslat, oldalt nem szerkesztettem).

- Forrás: Gmail, „weboldal 1” szál, feladó tataifejlesztes@gmail.com. Drive-link nincs, minden kép csatolmány.
- Eredetik: `_foto-eredeti/` (gitignore-olt, **nem commitolandó**), 43 egyedi fájl, eredeti néven.
- Webp-k: `public/assets/img/foto/<slug>-1400.webp` és `<slug>-700.webp`, minőség 80, `exif_transpose`, EXIF/GPS nélkül (ellenőrizve). 26 kép, 52 fájl.
- **Nincs felnagyítás**: ha az eredeti 1400 px-nél keskenyebb, a `-1400` fájl az eredeti szélességét kapja (a tényleges méret a B) táblában). Az srcset `w` értékét ehhez kell igazítani.
- Jelmagyarázat: **AI** = generált kép, **fotóhely** = `photo-placeholder`, **VALÓDI** = Margaréta fotója.

---

## A) A jelenleg használt képek, oldalanként

### A meglévő képfájlok (`public/assets/img/`)
- `ceruzas-fiu.webp` (1400x747): **AI illusztráció** (rajzfilmes fiú ceruzán repül).
- `gyerekek-kezek-csillag.webp` (1400x707): **AI vagy stock fotó**, valósághű, de nem valódi csoport (6 gyerek arca felülről, egymásra tett kezek).
- `gyerekek-zafirral.webp` (1400x677): **AI vagy stock fotó**, nem a valódi Zafír és nem valódi gyerekek. Felismerhető (generált) arcok.
- `mozaik-kor-gyerekek.webp` (1400x598) és `mozaik-kor-illusztracio.webp` (1400x832): **AI illusztráció**, katicákkal, felhővel, szivárvánnyal. Illusztrációként vállalható.
- `zafir.webp` (645x951, nincs 700-as változat): kivágott kutyafotó kék kendővel. **Ellenőrizendő**, hogy a valódi Zafír-e (a valódi fotókon is kék kendőt visel, ezért valószínű).
- `og-image.png`, favikonok: nem fotók.

### Főoldal (`index.html`)
- 99: hero polaroid: `gyerekek-kezek-csillag` (**AI**), előtöltve a 5. sorban is.
- 263: „Ki vár a műhelyben?” portré: **fotóhely** (Margaréta portré).
- 267: fotóhely (Margaréta fejlesztés közben, arc nélkül).
- 270: fotóhely (tetőtéri, fagerendás szoba).
- 273: fotóhely (Margaréta és Zafír csoportfoglalkozáson).
- 276: fotóhely (Margaréta a Barátságtáborban).
- 320: Zafír-szekció polaroid: `gyerekek-zafirral` (**AI**).
- 324: `zafir.webp` kivágott kutya (valószínűleg VALÓDI, ellenőrizendő).
- 399: mozaik nagy elem: `gyerekek-zafirral` (**AI**).
- 402: mozaik széles elem: `mozaik-kor-gyerekek` (**AI**).
- 405-410: mozaik kis elemek, mind **fotóhely**: gyöngyfűzés; gumik és tüskés labda; MOZAIK festett erdő; Barátságtábor; CSODABOGÁR betűfüzér; önarcképek.

### Programok (`programok.html`)
- 43: hero: `mozaik-kor-illusztracio` (**AI**).
- 45: hero mini polaroid: fotóhely (eszközök az asztalon, tetőtér).
- 75: Egyéni fejlesztés kártya: fotóhely (gyerekkéz betűkártyákkal).
- 96: Iskolaelőkészítő kártya: `ceruzas-fiu` (**AI**).
- 116: MOZAIK kártya: `mozaik-kor-gyerekek` (**AI**).
- 138: Merész Macska kártya: fotóhely („Illusztráció vagy semleges kép”).
- 159: Kutyás kártya: `gyerekek-zafirral` (**AI**).
- 180: Barátságtábor kártya: fotóhely (tópart).
- 201: Szülőkonzultáció kártya: fotóhely (két bögre).

### Egyéni fejlesztés (`program-egyeni-fejlesztes.html`)
- 140: hero: fotóhely (Margaréta és egy gyerek az asztalnál).
- 209: „eszköztárunk” polaroid: fotóhely (eszközök az asztalon).
- 287-290: „Képekben” 4 fotóhely: kéz ügyessége; mozgásos/ritmusos feladat; betűk és hangok; formák és irányok.

### Iskolaelőkészítő (`program-iskolaelokeszites.html`)
- 136: hero: `ceruzas-fiu` (**AI**).
- 195: „Mit csinálunk” polaroid: fotóhely (ritmus vagy fűzés).
- 270-273: „Képekben” 4 fotóhely: ceruzafogás; gombfűzés; formák és betűk; ritmusjáték.

### Kutyás foglalkozások (`program-kutyas-foglalkozasok.html`)
- 141: hero polaroid: `gyerekek-zafirral` (**AI**).
- 148: `zafir.webp` kivágott kutya (valószínűleg VALÓDI).
- 199: kutyakártya: `zafir.webp`.
- 287: „Képekben” 1.: `zafir.webp`.
- 288-290: „Képekben” fotóhely: bábozás; Zafír születésnapja; gyerek simogatja Zafírt.

### MOZAIK (`program-mozaik.html`)
- 95: hero: `mozaik-kor-illusztracio` (**AI**).
- 167: „Egy valódi alkalomból” polaroid: fotóhely (üvegre festett erdő).
- 260-263: „Képekben” 4 fotóhely: üvegerdő; zenélés; búcsúzó kör; festékes kezek.

### Merész Macska (`program-meresz-macska.html`)
- 132: hero polaroid: fotóhely („Illusztráció, nem fotó”).

### Barátságtábor (`program-baratsagtabor.html`)
- 102: hero polaroid: fotóhely (tópart).
- 164: polaroid: fotóhely (mezítlábas lábak).
- 248-251: „Képekben” 4 fotóhely: csapatjáték; meseterápia; lovarda; zenélés.

### Szülőkonzultáció (`program-szulokonzultacio.html`)
- 129: polaroid: fotóhely (két bögre tea).
- 244-246: „Képekben” 3 fotóhely: asztal két székkel; polc szakkönyvekkel; Margaréta jegyzetel.

### Kapcsolat (`kapcsolat.html`)
- 222: ajtó-polaroid: fotóhely (a ház bejárata kívülről).

### Rólunk (`rolunk.html`)
- 75: hero fő polaroid: fotóhely (betűfüzér, gyerekek, Margaréta).
- 79: hero kis polaroid: fotóhely (bejárat).
- 122-143: kollázs, 7 fotóhely: nagy portré; egyéni foglalkozás; MOZAIK körben; Margaréta Zafírral; táborban; íróasztalnál; anyák napi festés.
- 296: `zafir.webp`.
- 364-375: „A műhely” 4 fotóhely: tetőtéri szoba egészben; polc; párnás sarok; bejárat.

### Galéria (`galeria.html`)
- 41, 44: hero legyező: 2 fotóhely („Barátságtábor”, „Közös alkotás”).
- 47: hero első lap: `gyerekek-zafirral` (**AI**).
- 78: „Szerda délután Zafírral”: `gyerekek-zafirral` (**AI**).
- 91: „Zafír, a csoport kedvence”: `zafir.webp`.
- 99: „A MOZAIK műhely jelképe”: `mozaik-kor-illusztracio` (**AI**, illusztrációként maradhat).
- 108: „Együtt bátrabbak vagyunk”: `gyerekek-kezek-csillag` (**AI**).
- 132: „Iskolaelőkészítő: irány az első osztály”: `ceruzas-fiu` (**AI**).
- A többi 21 elem fotóhely (felsorolás a C) részben).

### Partials
- `partials/head.html`: csak `og-image.png` és favikonok. Fotó nincs.

---

## B) A kapott fotók

- 49 csatolmány érkezett, ebből **43 egyedi** fájl.
- 6 csatolmány „(1)” végű másolat, ezeket nem töltöttem le újra (azonosak az E0 eredetijeivel): 481080935 (E1), 483621392 (E2 és E3), 482120005 (E2), 7bd35b02 (E5), 0c801bfc (E5).
- `60081325` és `757236798` ugyanaz a kép (más tömörítés), csak a 757236798 lett konvertálva.
- Az `_n.jpg` végű nevek Facebookról letöltött, újratömörített képek. Az eredeti telefonos fájl jobb minőségű lenne.
- Levél-azonosítók:
  - E0 `1a0fe36c4f6fa900`: 27 kép, szándék nélkül.
  - E1 `1a103873c9745e04`: Egyéni fejlesztés.
  - E2 `1a10397a7dbfdf27`: Iskolaelőkészítő „Mit csinálunk”.
  - E3 `1a103bbf3af4931c`: Iskolaelőkészítő „Képekben”.
  - E5 `1a103ed707eab0e6`: Kutyás „Képekben”.
  - E6 `1a106a72d82fb81d`: MOZAIK, „NEM LÁTSZÓDHAT A GYEREKEK ARCA”.
  - E8 `1a1083ffe2b57245`: Merész Macska illusztráció.
  - E9 `1a108992bab9b5a8`: Rólunk.
- Döntés-kódok:
  - **OK**: használható.
  - **VÁGVA**: arcmentes kivágás készült.
  - **ENGEDÉLY**: felismerhető gyerekarc, szülői engedély kell.
  - **SZERZŐI JOG**: más alkotása.
  - **GYENGE**: minőség vagy kompozíció miatt nem javasolt.
  - **SZEMÉLYES ADAT**: gyereknév látszik.

| # | Eredeti fájl (eleje) | Levél | Szándék | Értékelés | Döntés | Webp (méret: 1400 / 700) |
|---|---|---|---|---|---|---|
| 1 | `710280881_…_n.jpg` | E9 | Rólunk portré | 1170x1170, éles, természetes fény, mosolygó szőke nő téglafal előtt. Valószínűleg Margaréta. | OK, **megerősítendő** | `margareta-portre` (1170 / 700) |
| 2 | `473386509_…_n.jpg` | E9 | Rólunk, anyák napi festés | 628x542, kicsi. Elefántos naplemente festmény, valószínűleg internetes „élményfestés” mintakép. | SZERZŐI JOG, GYENGE | nincs |
| 3 | `ERDŐ.jpg` | E6 | MOZAIK „Egy valódi alkalomból”, Főoldal, Galéria | 768x1024, üvegre festett színes formák aranykontúrral, két gyerekkéz. Arc nincs. | OK | `mozaik-uvegfestes-kezek` (768 / 700) |
| 4 | `MOZAIK1.jpg` | E6 | MOZAIK „Képekben” | 768x1024, lány hátulról, fröcskölős festés, festékes poharak. Arc nem látszik. | OK | `mozaik-festes-hatulrol` (768 / 700) |
| 5 | `MOZAIK 2.jpg` | E6 | MOZAIK „Képekben” | Kaparós lap, olvasható gyereknév („KEDVES LUCA…”). EXIF-forgatás 8. | SZEMÉLYES ADAT | nincs (csak elmosással) |
| 6 | `MOZAIK3.jpg` | E6 | MOZAIK „Képekben” | Felülnézet, gyerekek kollázst ragasztanak, kicsit sötét. A felső lány arca határeset. | VÁGVA (a felső lány kimarad) | `mozaik-kollazs-felulrol` (1137 / 700) |
| 7 | `MOZAIK4.jpg` | E6 | MOZAIK „Képekben” | Bekötött szem, de a száj és az áll felismerhető. Margaréta kérésének nem felel meg. | ENGEDÉLY | nincs |
| 8 | `MOZAIK5.jpg` | E6 | MOZAIK „Képekben” | Kezek agyagoznak, éles, jó közeli. | OK | `mozaik-agyagozas-kezek` (1400 / 700) |
| 9 | `MOZAIK6.jpg` | E6 | MOZAIK „Képekben” | Tetőtéri szoba: ugróiskola-szőnyeg, katicás párna, ülőpárnák. Jó fény. | OK | `tetoteri-szoba-ugroiskola` (1400 / 700) |
| 10 | `4f0600f8-….jpg` | E8 | Merész Macska illusztráció | Aláírt tusrajz (két macska), könyv- vagy munkafüzetoldal, 90°-kal elforgatva fotózva. | SZERZŐI JOG | nincs |
| 11 | `482077104_…_n.jpg` | E3 | Iskolaelőkészítő „Képekben” | 1316x640, kezek hajgumikkal egy ujj-sablonon. Arc nincs. | OK | `iskolaelokeszito-hajgumi-ujjak` (1316 / 700) |
| 12 | `8b0d2ecd-….jpg` | E3 | Iskolaelőkészítő „Képekben” | Felismerhető gyerekarc. | ENGEDÉLY | nincs |
| 13 | `3e09a3a2-….jpg` | E3 | Iskolaelőkészítő „Képekben” | Ugróiskola-szőnyeg tárgyakkal, labdával. Arc nincs. | OK | `ugroiskola-szonyeg-targyak` (1400 / 700) |
| 14 | `47969461-….jpg` | E3 | Iskolaelőkészítő „Képekben” | Fiú felülről (fejtető), matricás feladat csíptetős táblán. | OK | `matricazas-felulrol` (1400 / 700) |
| 15 | `483621392_…_n.jpg` | E0, E2, E3 | Iskolaelőkészítő | 1170x1560, fiú arca jól látszik, alul társasjáték-tábla kezekkel. | ENGEDÉLY az egészre; VÁGVA (alsó sáv) | `iskolaelokeszito-tarsasjatek-kezek` (1170 / 700) |
| 16 | `482120005_…_n.jpg` | E0, E2 | Iskolaelőkészítő „Mit csinálunk” | 2048x1536, fiú arca látszik, jobb oldalon golyós számoló és „10” sablon. | ENGEDÉLY az egészre; VÁGVA (jobb oldal) | `iskolaelokeszito-golyos-szamolo` (1229 / 700) |
| 17 | `481080935_…_n.jpg` | E0, E1 | Egyéni fejlesztés hero vagy „eszköztárunk” | 1170x877, kezek formaválogató feladatlappal. Arc nincs. | OK | `egyeni-formak-feladatlap` (1170 / 700) |
| 18 | `481081718_…_n.jpg` | E0 | nincs | Szemüveges fiú arca látszik, alul útkirakó kézzel. | ENGEDÉLY az egészre; VÁGVA (alsó rész) | `egyeni-ut-kirako-kez` (936 / 700) |
| 19 | `481785503_…_n.jpg` | E0 | nincs | Felismerhető gyerekarc, névkártya („Noel”). | ENGEDÉLY, SZEMÉLYES ADAT | nincs |
| 20 | `484580843_…_n.jpg` | E0 | nincs | Három lány arccal, Csodabogár-pólókat tartanak. | ENGEDÉLY az egészre; VÁGVA (állak alatt, csak a pólók) | `csodabogar-polok` (1024 / 700, nagyon széles csík, tartalék) |
| 21 | `982922c1-….jpg` | E0 | nincs | Tábor, gyerekarcok, katicás pólók, kanalas játék. | ENGEDÉLY az egészre; VÁGVA (pólók és kanalak) | `tabor-polok-kanalak` (1044 / 700) |
| 22 | `757236798_…_n.jpg` | E5 | Kutyás „Képekben” | Sok gyerekkéz simogatja Zafírt. Bal lent egy fej oldalról, de az arc nem felismerhető. | OK | `zafir-simogatas-kezek` (1400 / 700) |
| 23 | `60081325-….jpg` | E0 | nincs | A 22. kép másolata. | kihagyva (duplikátum) | nincs |
| 24 | `0c801bfc-….jpg` | E0, E5 | Kutyás „Képekben” | 768x1024, Zafír fekszik, körülötte érzelem-emoji kártyák, egy felnőtt keze. Az egyik kártyán halvány „123RF” vízjel. | OK (a vízjel apró) | `zafir-erzelemkartyak` (768 / 700) |
| 25 | `7bd35b02-….jpg` | E0, E5 | Kutyás „Képekben” | Életlen, gyenge. Gyerekarc is van rajta. | GYENGE, ENGEDÉLY | nincs |
| 26 | `652493063_…_n.jpg` | E5 | Kutyás „Képekben” | Gyerekarcok és egy felnőtt. | ENGEDÉLY | nincs |
| 27 | `19a3ead3-….jpg` | E0 | nincs | 2048x1536, mosolygó Zafír, körülötte katicás pólós gyerekek. Fent egy félig látszó arc, jobbra egy felnőtt. | VÁGVA (felső sáv és jobb oldal le) | `zafir-tabor-polok` (1331 / 700) |
| 28 | `62cee3b1-….jpg` | E0 | nincs | Zafír fekszik, jobbra egy fiú profilból. | VÁGVA (csak Zafír, bal oldal) | `zafir-portre` (707 / 700) |
| 29 | `5ae337b0-….jpg` | E0 | nincs | Karikás alagút, fiú mászik (arca lefelé), háttérben Zafír. | OK | `kutyas-karikak-zafir` (1400 / 700) |
| 30 | `9e20122f-….jpg` | E0 | nincs | Papírkollázs kutya, gyerekkezek. Arc nincs. | OK | `kutyas-papirkollazs-kutya` (1400 / 700) |
| 31 | `8fd5e573-….jpg` | E0 | nincs | Lány eteti Zafírt, oldalprofil, határeset. | ENGEDÉLY | nincs |
| 32 | `3644bf9b-….jpg` | E0 | nincs | A szoba tükörben, ugróiskola-szőnyeg. Az ablak beégett, kissé ferde. | OK, tartalék | `muhely-szoba-tukor` (1400 / 700) |
| 33 | `ae96dc40-….jpg` | E0 | nincs | Irodasarok, hangsúlyos idegen plakát. | GYENGE | nincs |
| 34 | `4bfac451-….jpg` | E0 | nincs | Színes ceruzák virágos bögrében, háttérben a szoba. Szép. | OK | `ceruzak-bogre` (1400 / 700) |
| 35 | `ea7631d7-….jpg` | E0 | nincs | Narancs fotel, katicás és horgolt párnák, tetőtér. | OK | `pihenosarok-fotel-parnak` (1400 / 700) |
| 36 | `fe979469-….jpg` | E0 | nincs | AI-szerű rajzos mém („A gyerek nem rossz. Csak kreatívan rombolja az idegrendszerem.”). Nem fotó, a hangnem sem illik. | SZERZŐI JOG, GYENGE | nincs |
| 37 | `829543465_…_n.jpg` | E0 | nincs | 896x1195, zöld ajtó Csodabogár-táblával. | OK | `bejarati-ajto-tabla` (896 / 700) |
| 38 | `19e37995-….jpg` | E0 | nincs | 1080x1920, „Barátság füzet 2026” borító (labirintus, katica). | OK | `baratsag-fuzet-2026` (1080 / 700) |
| 39 | `c49b03f5-….jpg` | E0 | nincs | Füzetoldal gyereknevekkel (Félix, Fani, Emil). | SZEMÉLYES ADAT | nincs |
| 40 | `48d8a184-….jpg` | E0 | nincs | Tábor, piknikasztalok, gyerekarcok. | ENGEDÉLY | nincs |
| 41 | `66aedbfa-….jpg` | E0 | nincs | Kötélhinta, katicás pólós fiúk, arcok látszanak. | ENGEDÉLY | nincs |
| 42 | `a8f00ddf-….jpg` | E0 | nincs | Tábori túra katicás pólókban, nagyon jó hangulat. Engedéllyel kiváló hero lenne (Barátságtábor). | ENGEDÉLY | nincs |
| 43 | `1946a1b4-….jpg` | E0 | nincs | Felnőtt nő (valószínűleg Margaréta) gyerekekkel körben. | ENGEDÉLY | nincs |

Összesen: 26 webp-forrás. Ebből 18 eredeti képarányú, 8 vágott.

---

## C) Elhelyezési javaslat

**Állapot (2. fázis, 2026-12-07):** a jelölések: **[ELHELYEZVE]** = bekerült a forrásba (`src/build/pages`), **[MARAD]** = helyőrző vagy régi kép maradt, **[ELTÉRÉS]** = másképp került be, mint a javaslat. A végleges alt szövegek és feliratok a forrásban vannak, néhol rövidebbek az itteni javaslatnál. Új CSS nem kellett: a meglévő `.polaroid img` (object-fit: cover) és `.ratio-*` osztályok elegendők. A Galéria hero-lapjai `aria-hidden` konténerben vannak, ezért ott `alt=""` maradt, srcset nélkül, ahogy a régi kép is volt.

Formátum: oldal → hely (sor a forrásban) → most → új fájl → alt szöveg. A `data-caption` és a látható felirat több helyen igazítandó az új képhez (jelölve: **felirat**).

### Főoldal
- **[ELHELYEZVE]** 99 hero → `gyerekek-kezek-csillag` (AI) → `zafir-tabor-polok` → „Zafír a gyerekek között a műhely szőnyegén”. Ha megjön az engedély, jobb lenne az `a8f00ddf` (tábori túra).
- **[ELHELYEZVE]** 263 portré → fotóhely → `margareta-portre` (**megerősítés után**) → „Píri Margaréta, a Csodabogár Fejlesztő Műhely vezetője”.
- **[ELHELYEZVE]** 270 tetőtéri szoba → fotóhely → `tetoteri-szoba-ugroiskola` → „A tetőtéri foglalkoztató ugróiskola-szőnyeggel és puha ülőpárnákkal”.
- **[MARAD]** 267, 273, 276 (Margaréta munka közben, Zafírral, táborban) → marad fotóhely, nincs ilyen kép (lásd D).
- **[ELHELYEZVE]** 320 Zafír polaroid → `gyerekek-zafirral` (AI) → `zafir-simogatas-kezek` → „Gyerekkezek simogatják Zafír bundáját”.
- **[MARAD]** 324 `zafir.webp` → marad (ha valódi Zafír). Alternatíva nincs, mert ez kivágott, átlátszó hátterű kép.
- **[ELHELYEZVE]** 399 mozaik nagy → `gyerekek-zafirral` (AI) → `kutyas-karikak-zafir` → „Karikákon átbújós játék, a háttérben Zafír figyel”. **felirat**
- **[MARAD]** 402 mozaik széles → `mozaik-kor-gyerekek` (AI) → marad illusztrációnak, vagy `mozaik-kollazs-felulrol` → „Közös kollázs készül a MOZAIK csoportban”. **felirat** Az AI illusztráció maradt.
- **[ELHELYEZVE]** 407 „MOZAIK csoport közösen festett erdője” → fotóhely → `mozaik-uvegfestes-kezek` → „Üveglapra festett közös erdő, két gyerekkéz ecsettel” (Margaréta kérése, E6).
- **[ELHELYEZVE]** 406 „gumikkal és tüskés labdával” → fotóhely → `iskolaelokeszito-hajgumi-ujjak` → „Színes gumik az ujjakon, ügyességi feladat”. **felirat**
- **[MARAD]** 405, 408-410 (gyöngyfűzés, tábor, betűfüzér, önarcképek) → marad fotóhely.

### Programok
- **[ELHELYEZVE]** 45 hero mini → fotóhely → `ceruzak-bogre` → „Színes ceruzák bögrében a foglalkoztató asztalán”.
- **[ELHELYEZVE]** 75 Egyéni fejlesztés → fotóhely → `egyeni-formak-feladatlap` → „Gyerekkezek formákat válogatnak egy feladatlapon”.
- **[ELHELYEZVE]** 96 Iskolaelőkészítő → `ceruzas-fiu` (AI) → `iskolaelokeszito-golyos-szamolo` → „Golyós számoló és számkártya az iskolaelőkészítőn”.
- **[ELHELYEZVE]** 116 MOZAIK → `mozaik-kor-gyerekek` (AI) → `mozaik-uvegfestes-kezek` → „A MOZAIK csoport üveglapra festett közös erdője”.
- **[MARAD]** 138 Merész Macska → marad fotóhely vagy illusztráció (ezeken nem fotóznak; a 4f0600f8 szerzői jog miatt nem jó).
- **[ELHELYEZVE]** 159 Kutyás → `gyerekek-zafirral` (AI) → `zafir-tabor-polok` → „Zafír a gyerekek között a műhely szőnyegén”.
- **[ELHELYEZVE]** 180 Barátságtábor → fotóhely → átmenetileg `tabor-polok-kanalak` → „Kanalas ügyességi játék katicás pólóban a táborban”. Engedéllyel `a8f00ddf`.
- **[ELHELYEZVE]** 201 Szülőkonzultáció → fotóhely → `pihenosarok-fotel-parnak` → „Kényelmes fotel és párnák a beszélgetős sarokban”.

### Egyéni fejlesztés (E1: 481080935)
- **[ELHELYEZVE]** 140 hero → fotóhely → `egyeni-formak-feladatlap` → „Gyerekkezek formákat válogatnak egy feladatlapon”.
- **[ELHELYEZVE]** 209 „eszköztárunk” → fotóhely → `ceruzak-bogre` → „Színes ceruzák bögrében a foglalkoztató asztalán”.
- **[ELHELYEZVE]** 287 „kéz ügyessége” → `matricazas-felulrol` → „Matricás feladat csíptetős táblán, felülről fotózva”.
- **[ELHELYEZVE]** 288 „mozgásos, ritmusos” → `ugroiskola-szonyeg-targyak` → „Ugróiskola-szőnyeg labdával és apró tárgyakkal”.
- **[MARAD]** 289 „betűk és hangok” → marad fotóhely.
- **[ELHELYEZVE]** 290 „formák és irányok” → `egyeni-ut-kirako-kez` → „Útkirakó feladat: egy gyerekkéz illeszti a darabokat”.

### Iskolaelőkészítő (E2 és E3)
- **[MARAD]** 136 hero → `ceruzas-fiu` (AI illusztráció) → maradhat, vagy `iskolaelokeszito-golyos-szamolo`.
- **[ELHELYEZVE]** 195 „Mit csinálunk” → fotóhely → `iskolaelokeszito-golyos-szamolo` (a 482120005 arcmentes kivágása) → „Golyós számoló és számkártya az iskolaelőkészítőn”. Alternatíva: `iskolaelokeszito-tarsasjatek-kezek`.
- **[ELHELYEZVE]** 270 „ceruzafogás” → `matricazas-felulrol` → „Matricás feladat csíptetős táblán, felülről fotózva”. **felirat**
- **[ELHELYEZVE]** 271 „gombfűzés” → `iskolaelokeszito-hajgumi-ujjak` → „Színes gumik az ujjakon, a kéz ügyességét fejlesztő feladat”. **felirat**
- **[ELHELYEZVE]** 272 „formák és betűk” → `iskolaelokeszito-tarsasjatek-kezek` → „Képes társasjáték, gyerekkezek bábukkal”. **felirat**
- **[ELHELYEZVE]** 273 „ritmusjáték” → `ugroiskola-szonyeg-targyak` → „Ugróiskola-szőnyeg labdával és apró tárgyakkal”. **felirat**
- A 8b0d2ecd (E3 ötödik képe) engedély nélkül kimarad.

### Kutyás foglalkozások (E5)
- **[ELHELYEZVE]** 141 hero → `gyerekek-zafirral` (AI) → `zafir-tabor-polok` → „Zafír a gyerekek között a szőnyegen”.
- **[MARAD]** 148 `zafir.webp` (kivágott) → marad.
- **[MARAD]** 199 kutyakártya → `zafir.webp` → `zafir-portre` vagy marad → „Zafír, a terápiás golden retriever”.
- **[ELHELYEZVE]** 287 → `zafir.webp` → `zafir-erzelemkartyak` (E5) → „Zafír pihen, körülötte érzelemkártyák”. **felirat**
- **[ELHELYEZVE]** 288 „bábozás” → `kutyas-papirkollazs-kutya` → „Közösen készített papírkollázs kutya”. **felirat**
- **[ELHELYEZVE]** 289 „születésnap” → `kutyas-karikak-zafir` → „Karikákon átbújós játék, a háttérben Zafír figyel”. **felirat**
- **[ELHELYEZVE]** 290 „gyerek simogatja Zafírt” → `zafir-simogatas-kezek` (E5) → „Gyerekkezek simogatják Zafír bundáját”.
- A 652493063 és a 7bd35b02 (E5) kimarad: engedély kell, illetve életlen.

### MOZAIK (E6, arc nem látszhat)
- **[MARAD]** 95 hero → `mozaik-kor-illusztracio` (AI illusztráció) → marad.
- **[ELHELYEZVE]** 167 „Egy valódi alkalomból” → fotóhely → `mozaik-uvegfestes-kezek` → „Üveglapra festett közös erdő, két gyerekkéz ecsettel”.
- **[ELHELYEZVE]** 260 → `mozaik-kollazs-felulrol` → „Közös kollázs készül, felülről fotózva”. **felirat**
- **[ELHELYEZVE]** 261 „zenélés” → `mozaik-festes-hatulrol` → „Fröcskölős festés, a gyerek hátulról látszik”. **felirat**
- **[ELHELYEZVE]** 262 „búcsúzó kör” → `tetoteri-szoba-ugroiskola` → „A szoba, ahol a csoport találkozik”. **felirat**
- **[ELHELYEZVE]** 263 „festékes kezek” → `mozaik-agyagozas-kezek` → „Agyagozó kezek közelről”. **felirat**
- MOZAIK 2 (név látszik) és MOZAIK4 (arc) kimarad.

### Merész Macska
- **[MARAD]** 132 → marad fotóhely. A 4f0600f8 szerzői jog miatt nem tehető ki. Margaréta azt is írta (E8), hogy a „Képekben” rész törlendő, mert ott nem fotóznak. Ez szövegmunka, a fő munkamenet dolga.

### Barátságtábor
- **[MARAD]** 102 hero → marad fotóhely. Engedéllyel `a8f00ddf` (tábori túra).
- **[MARAD]** 164 „mezítlábas lábak” → marad fotóhely.
- **[ELHELYEZVE]** 248 „csapatjáték” → `tabor-polok-kanalak` → „Kanalas ügyességi játék katicás pólóban”.
- **[ELTÉRÉS]** 249 → `zafir-tabor-polok` (**ellenőrizendő**, hogy táborban készült-e) → „Zafír a katicás pólós gyerekek között”. **felirat** Elhelyezéskor: ide a `baratsag-fuzet-2026` került („Barátság füzet”), mert nem biztos, hogy a 19a3ead3 táborban készült.
- **[ELTÉRÉS]** 250 → `baratsag-fuzet-2026` → „A 2026-os Barátság füzet borítója”. **felirat** (álló, 9:16 kép, a négyzetes kivágásnál a felső rész maradjon). Elhelyezéskor: a füzet a 249-es helyre került, a 250 (lovarda) maradt fotóhely.
- **[MARAD]** 251 → marad fotóhely.

### Szülőkonzultáció
- **[ELTÉRÉS]** 129 → fotóhely → `ceruzak-bogre` → „Színes ceruzák bögrében az asztalon”. Elhelyezéskor: a hero a `pihenosarok-fotel-parnak` lett, mert a felirat („üljünk le egy teára”) a fotelhez illik.
- **[ELTÉRÉS]** 244 „beszélgetős sarok” → `pihenosarok-fotel-parnak` → „Kényelmes fotel és párnák a beszélgetős sarokban”. Elhelyezéskor: itt a `ceruzak-bogre` lett („A műhely asztala”).
- **[MARAD]** 245, 246 → marad fotóhely.

### Kapcsolat
- **[ELHELYEZVE]** 222 ajtó → fotóhely → `bejarati-ajto-tabla` → „A Csodabogár Fejlesztő Műhely ajtaja a táblával”. **Ellenőrizendő**, hogy ez az utcai bejárat vagy a belső ajtó.

### Rólunk
- **[MARAD]** 75 hero fő → marad fotóhely, vagy átmenetileg `tetoteri-szoba-ugroiskola`.
- **[ELHELYEZVE]** 79 hero kis (bejárat) → `bejarati-ajto-tabla` → „A műhely ajtaja Tatán”.
- **[ELHELYEZVE]** 122 nagy portré → `margareta-portre` (**megerősítés után**) → „Píri Margaréta mosolyogva”.
- **[MARAD]** 126, 129, 133, 136, 140 → marad fotóhely. A 136-hoz engedéllyel az `1946a1b4`.
- **[MARAD]** 143 „anyák napi festés” → marad fotóhely (a 473386509 szerzői jog és felbontás miatt nem jó).
- **[MARAD]** 296 `zafir.webp` → marad, vagy `zafir-portre`.
- **[ELHELYEZVE]** 364 „tetőtéri szoba egészben” → `tetoteri-szoba-ugroiskola` → „A tetőtéri foglalkoztató fagerendákkal, ugróiskola-szőnyeggel”.
- **[MARAD]** 369 „polc” → marad fotóhely.
- **[ELHELYEZVE]** 372 „párnás sarok” → `pihenosarok-fotel-parnak` → „Fotel és puha párnák a földön ülős sarokban”.
- **[MARAD]** 375 „bejárat” → `bejarati-ajto-tabla` (ha a 79 nem ezt kapja). Nem került be, mert a 79 már ezt kapta.

### Galéria (a fotóhelyek felirat szerint)
- **[ELHELYEZVE]** 41 hero „Barátságtábor” → `tabor-polok-kanalak` → „Kanalas játék a táborban”.
- **[ELHELYEZVE]** 44 hero „Közös alkotás” → `mozaik-uvegfestes-kezek` → „Üveglapra festett közös erdő”.
- **[ELHELYEZVE]** 47 hero első → `gyerekek-zafirral` (AI) → `zafir-simogatas-kezek` → „Gyerekkezek simogatják Zafírt”.
- **[ELHELYEZVE]** 78 „Szerda délután Zafírral” → `gyerekek-zafirral` (AI) → `kutyas-karikak-zafir` → „Karikás játék Zafírral”.
- **[ELHELYEZVE]** 82 „A műhely, ahová a gyerekek érkeznek” → `tetoteri-szoba-ugroiskola` → „A tetőtéri foglalkoztató”.
- **[ELHELYEZVE]** 88 „A MOZAIK csoport közös erdője” → `mozaik-uvegfestes-kezek` (E6 kérés) → „Üveglapra festett közös erdő”.
- **[ELHELYEZVE]** 91 „Zafír, a csoport kedvence” → `zafir.webp` → `zafir-portre` → „Zafír a szőnyegen fekszik”.
- **[ELHELYEZVE]** 108 „Együtt bátrabbak vagyunk” → `gyerekek-kezek-csillag` (AI) → `mozaik-kollazs-felulrol` → „Közös kollázs, felülről”.
- **[ELHELYEZVE]** 118 „Agytorna gumikkal és tüskés labdával” → `iskolaelokeszito-hajgumi-ujjak` → „Színes gumik az ujjakon”. **felirat**
- **[ELHELYEZVE]** 130 „Közös alkotás” → `mozaik-festes-hatulrol` → „Fröcskölős festés”.
- **[ELHELYEZVE]** 132 „Iskolaelőkészítő” → `ceruzas-fiu` (AI) → `iskolaelokeszito-golyos-szamolo` → „Golyós számoló az iskolaelőkészítőn”.
- **[MARAD]** Új elemként felvehető: `matricazas-felulrol`, `ugroiskola-szonyeg-targyak`, `kutyas-papirkollazs-kutya`, `zafir-erzelemkartyak`, `mozaik-agyagozas-kezek`, `ceruzak-bogre`, `pihenosarok-fotel-parnak`, `egyeni-formak-feladatlap`, `baratsag-fuzet-2026`, `muhely-szoba-tukor`.
- **[MARAD]** Marad fotóhely: tópart (85), gyöngyfűzés (94), anyák napja (97), dobozos polc (103), mesedélelőtt (106), bábozás (112), önarcképek (115), lovarda (121), betűfüzér (124), Zafír születésnapja (127), mezítláb (136), befűzős alma (139), hangszerek (142), tanévzáró (145), csoportkép (148).
- Megjegyzés: a `-1400` fájl több képnél keskenyebb 1400 px-nél (lásd B), ezért az srcset-ben a valódi szélességet kell megadni (pl. `mozaik-uvegfestes-kezek-1400.webp 768w`). A 768 és 707 px széles forrásoknál a két méret közel azonos, ott elég lehet a `-700`.

---

## D) Ami nem jó, és mit kérjünk helyette Margarétától

### Nem használható vagy gyenge
- `473386509` (elefántos festmény): kicsi (628x542), és valószínűleg internetes mintakép.
- `4f0600f8` (macskás tusrajz): könyv- vagy munkafüzet-illusztráció aláírással, elforgatva fotózva.
- `fe979469` (mém): AI-szerű rajz, idegen alkotás, és a „rombolja az idegrendszerem” hangnem nem illik a szülőknek szóló, meleg szöveghez.
- `ae96dc40` (irodasarok): rendetlen kompozíció, hangsúlyos idegen plakát.
- `7bd35b02`: életlen.
- `MOZAIK 2`, `c49b03f5`, `481785503`: olvasható gyereknév.
- `3644bf9b` (tükörkép): beégett ablak, csak tartaléknak.
- A Facebookról mentett (`_n.jpg`) képek újratömörítettek, és néhol 1400 px-nél kisebbek.
- Az AI-képek (`gyerekek-kezek-csillag`, `gyerekek-zafirral`) valósághű, de nem valódi gyerekeket és nem a valódi Zafírt mutatják. Ezeket a valódi fotókkal érdemes kiváltani. Az illusztrációk (`ceruzas-fiu`, `mozaik-kor-*`) vállalhatók.

### Kérdések és kérések Margarétának (magázva)
- „Ön van a téglafal előtti, mosolygós portrén (710280881)? Kitehetjük a Rólunk oldalra és a főoldalra?”
- „Az elefántos festmény saját ötlet, vagy egy internetes mintakép alapján készült?” Helyette: egy fotó az anyák napi közös festésről (kezek, festmények, arcok nélkül).
- „A macskás rajz egy könyvből van? Ha igen, a Merész Macskához inkább saját rajzot vagy illusztrációt tennénk.”
- „Az ajtós kép (zöld ajtó a táblával) az utcai bejárat? Ha nem, kérnénk egy fotót a ház bejáratáról kívülről, hogy a szülők könnyen megtalálják.”
- „A Zafíros, katicás pólós kép (19a3ead3) a táborban készült?”
- „Van szülői engedélyük arra, hogy a gyerekek arca a weboldalon is megjelenjen? Az E) listában lévő képekhez kellene.”
- Új fotók, amelyekre nincs kép (arcok nélkül, telefonos eredetiben, ne Facebookról mentve):
  - Margaréta munka közben egy gyerekkel (a gyerek háttal vagy csak a kezek).
  - Margaréta és Zafír együtt.
  - Margaréta az íróasztalnál, a tetőtérben.
  - Polc a fejlesztő játékokkal, dobozokkal.
  - A színes CSODABOGÁR betűfüzér a falon.
  - Gyöngyfűzés, gombfűzés, befűzős alma (kezek közelről).
  - Betűkártyák az asztalon.
  - Hangszerek a szőnyegen.
  - Bábozás, Zafír születésnapja.
  - Tábor: gyerekek háttal a tóparton, mezítlábas lábak a fűben, lovarda, meseterápia a szabadban.
  - Tanévzáró, önarcképek (nevek nélkül).

---

## E) Engedélyre váró képek (felismerhető gyerekarc)

Webp nem készült belőlük. Ha megjön a szülői engedély, a `_foto-eredeti/` mappából konvertálhatók.

- `MOZAIK4.jpg` (E6): bekötött szem, a száj és az áll látszik. Margaréta kérése miatt engedéllyel sem javasolt.
- `8b0d2ecd-….jpg` (E3): iskolaelőkészítő, gyerekarc.
- `652493063_…_n.jpg` (E5): kutyás csoport, gyerekek és egy felnőtt.
- `483621392_…_n.jpg` (E0, E2, E3): fiú társasjátékkal. Arcmentes kivágás kész.
- `482120005_…_n.jpg` (E0, E2): fiú golyós számolóval. Arcmentes kivágás kész.
- `481081718_…_n.jpg` (E0): szemüveges fiú útkirakóval. Arcmentes kivágás kész.
- `484580843_…_n.jpg` (E0): három lány Csodabogár-pólókkal. Arcmentes kivágás kész.
- `982922c1-….jpg` (E0): tábori kanalas játék. Arcmentes kivágás kész.
- `481785503_…_n.jpg` (E0): gyerekarc és névkártya („Noel”). A név miatt engedéllyel is csak elmosva.
- `48d8a184-….jpg` (E0): tábor, piknikasztalok.
- `66aedbfa-….jpg` (E0): kötélhinta, katicás pólós fiúk.
- `a8f00ddf-….jpg` (E0): tábori túra. **Engedéllyel a legjobb Barátságtábor-hero.**
- `1946a1b4-….jpg` (E0): Margaréta (valószínűleg) gyerekekkel körben. Rólunk „táborban” helyre.
- `8fd5e573-….jpg` (E0): lány eteti Zafírt, oldalprofil.
- `7bd35b02-….jpg` (E0, E5): gyerekarc, ráadásul életlen.

Továbbá személyes adat miatt nem használható: `MOZAIK 2.jpg` (név a kaparós lapon) és `c49b03f5-….jpg` (nevek a füzetoldalon).

---

## F) Régi képek, amelyekre már semmi nem hivatkozik

A 2. fázis után (forrás, partials, CSS, JS átnézve). **2026-12-07: a fő munkamenet törölte őket** a `public/`-ból (git-előzményben megvannak), mert valódinak látszó AI-gyerekeket mutattak.

- `public/assets/img/gyerekek-kezek-csillag.webp` és `gyerekek-kezek-csillag-700.webp` (AI vagy stock, valódinak látszó gyerekek). Volt: Főoldal hero és a preload link, Galéria „Együtt bátrabbak vagyunk”.
- `public/assets/img/gyerekek-zafirral.webp` és `gyerekek-zafirral-700.webp` (AI vagy stock). Volt: Főoldal Zafír-polaroid és mozaik, Programok, Kutyás hero, Galéria hero és rács.

Még használatban (maradnak):
- `ceruzas-fiu` (AI illusztráció): Iskolaelőkészítő hero.
- `mozaik-kor-gyerekek` (AI illusztráció): Főoldal mozaik.
- `mozaik-kor-illusztracio` (AI illusztráció): Programok hero, MOZAIK hero, Galéria.
- `zafir.webp` (kivágott Zafír): Főoldal, Kutyás hero-matrica és kutyakártya, Rólunk.
- `og-image.png`: közösségi előnézet. Ellenőrizve: logó és szöveg, fotó nincs rajta, maradhat.

Nem került be, de előkészítve: a Rólunk csapatkártyájába (`team-card__photo`) Margaréta portréja. Ehhez CSS kellene (`.team-card__photo` kép-változat); amíg Margaréta nem erősíti meg a portrét, nem tesszük be.

## G) Margó kérdőív-válaszai után (2026-12-12)

- **FE-2: engedély megvan** a `652493063_1846596459606660_4089683396786015380_n.jpg` képre (kutyás csoport, gyerekek és egy felnőtt) → `public/assets/img/foto/kutyas-csoport-zafirral-700.webp` / `-1400.webp`, a Kutyás oldal hero-ja. Egy kislány arca profilból részben látszik (engedéllyel rendben).
- **FM-2:** a `zafir-tabor-polok` a táborban készült → a Barátságtábor hero-jába is bekerült.
- **FM-1:** a zöld ajtó az utcai bejárat (Kapcsolat: „Az utcai bejárat”).
- **FN-2:** a macskás tusrajz nem használható (más alkotása); a Merész Macskánál illusztráció-helyőrző marad.
- **K-7 és a többi FE-sor (FE-1, FE-3...FE-13): üres válasz** → ezek a képek nem kerülnek ki, minden más fotó arcmentes marad. A kért új képekre (FK-1...FK-18) sem jött válasz.

## H) 2. kérdőív-kör fotói (2026-12-29)

Forrás: a visszaküldött Word-dokumentumba illesztett képek. Az eredetik: `_foto-eredeti/kor2-<ID>.*` (gitignore). A Word tömörít, ezért **mind a hathoz jobb minőségű eredetit kérünk**; csere után ugyanez a fájlnév és kivágás maradhat. A `-1400` fájl a forrás méreténél nem nagyobb (nincs felskálázás), EXIF nélkül.

| ID | Fájl (`public/assets/img/foto/`) | Hol | Kivágás (forrás px) és homályosítás |
|---|---|---|---|
| FK-2 | `margareta-zafir-csoportban-700/-1400.webp` (946x1000) | Főoldal és Rólunk kollázs | y 545-1545. A jobb szélen a tükörben látszó gyerek elmosva. A Zafírt ölelő gyerek hátulról, oldalról látszik. |
| FN-1 | `anyak-napi-festes-hatulrol-700/-1400.webp` (960x720) | Galéria „Anyák napi páros festés” | Teljes kép; a vászon mögötti idegen arc elmosva. |
| FK-11 | `meseterapia-meseterkep-rajzok-700/-1400.webp` (812x609) | Galéria „Meseterápia mesetérképpel” | y 850-2002: ebből a bal oldali rész: a kezek és a mesetérkép. A fiú feje és az „A POKOL” feliratú gyerekrajz tudatosan nincs a képen. |
| FK-13 | `betukartyak-iras-kez-700/-1400.webp` (1400x1050) | Egyéni fejlesztés, „betűk, hangok” | Teljes kép, csak kezek; a füzetben nincs név. |
| FK-14 | `fejleszto-jatekok-polc-700/-1400.webp` (840x960) | Szülőkonzultáció, Rólunk („a polcok”), Galéria | x 600-1440, y 600-1560: csak a polc. |
| FK-16 | `babozas-margaretaval-700.webp` (560x420) | Galéria „Bábozás a csoportban” | x 885-1745, y 318-963. A bal oldali gyerekek és a tükör levágva, az előtérben ülő kislány és a mögötte lévő gyerek arca erősen elmosva. A kivágást szűkítettük, így az elmosott kislányból csak egy sáv látszik. Margó és a báb éles. |

- **FK-16:** a gyerekek arcához nincs szülői engedély, ezért a vágatlan eredeti nem kerülhet ki. Jobb minőségű eredetinél is meg kell ismételni a kivágást és az elmosást.
- **FE-1:** nincs engedély, a `8b0d2ecd-...` kép nem kerül ki. **FN-2:** a macskás tusrajz továbbra sincs az oldalon.
- Meglévő képek új helyen (Rólunk): `margareta-portre` a csapatkártyán, `bejarati-ajto-tabla` az „itt jöjjenek be” helyen.
- **Kutyás oldal hero (javító kör, 2026-12-29):** új álló kivágás, `kutyas-kapu-zafirral-700/-1400.webp` (960x1280, a `kutyas-csoport-zafirral-1400`-ból, x 440-1400, y 215-1495): Zafír feje és a kapu gépen és mobilon is látszik, a bal szélső gyerekarcok nincsenek a képen. Az eredeti `kutyas-csoport-zafirral` fájlok megmaradtak (FE-2: van engedély).
- **Rólunk (javító kör, 2026-12-29):** a hero nagy képe `tetoteri-szoba-ugroiskola`, a betűfüzér-fotóhely a kis képre került. „A műhely” blokk nagy képe `pihenosarok-fotel-parnak`, alatta a bejárat, a polcok és az `ugroiskola-szonyeg-targyak`.
- **Galéria (javító kör, 2026-12-29):** a rácsban a valódi képek állnak elöl, a fotóhelyek a végén. A számláló csak a valódi képeket számolja.
