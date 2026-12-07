# Kérdések a weboldalhoz (Csodabogár Fejlesztő Műhely), 2026. december 7.

> Ez a Margónak küldött kérdőív (`_margonak/kerdesek-margonak-2026-12.docx`) szövege, ugyanazokkal a sorszámokkal, a forrásfájlokkal.
> A visszaérkező válaszokat a sorszám alapján kell beépíteni a megadott forrásfájlba (utána build, tesztek).
> Ha egy sor válasza beépült, a sorszám elé írd: „[KÉSZ]”.

## Először ezek a legfontosabbak

Ha csak kevés időd van, ezt a 12 kérdést válaszold meg először.

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| K-1 | Főoldal, az oldal tetején, a nagy cím („Minden gyerek egy csodabogár. Segítünk, hogy előbújjon.”) alatti bekezdés.<br>Most ez áll: „Egyéni fejlesztés, iskolaelőkészítés, szorongásoldás és kutyás foglalkozások 5-16 éves gyerekeknek Tatán, Píri Margaréta vezetésével. Foglalkozásainkon a gyermek erősségeire támaszkodva, a kis lépések elvét követve segítjük az elakadások feloldását.”<br>(forrás: `src/build/pages/index.html`) | A főoldal tetején rövidítettük a bemutatkozó szöveget, hogy a szülő gyorsan átlássa. Az új szöveg balra látható.<br>A te eredeti, hosszabb szöveged lejjebb, a programok bevezetőjébe került: „Komplex, egyénre szabott képességfelmérés és -fejlesztés, iskolaelőkészítés, gyógypedagógiai foglalkozások (a diszlexia és a diszgráfia prevenciója és korrekciója), MOZAIK szorongásoldó program kiscsoportban, állatasszisztált foglalkozások és nyári tábor Tatán, Píri Margaréta - Margó - vezetésével.”<br>Jó így? |  |
| K-2 | Merész Macska, több helyen: Főoldal (programok), Programok, MOZAIK oldal (kérdések és „Ez is érdekelheti”), Merész Macska oldal, Szülőkonzultáció.<br>Most ez áll: „10 éves kortól”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/programok.html`, `src/build/pages/program-mozaik.html`, `src/build/pages/program-meresz-macska.html`, `src/build/pages/program-szulokonzultacio.html`) | Régen 12 év állt itt, de a leveleidben háromszor is 10 évet írtál, ezért most mindenhol „10 éves kortól” szerepel. Jó így? |  |
| K-3 | Merész Macska oldal teteje, a rövid adatoknál, és a Programok oldalon a Merész Macska kártyája. Most nincs kiírva.<br>(forrás: `src/build/pages/program-meresz-macska.html`, `src/build/pages/programok.html`) | Hány alkalomból áll a Merész Macska program, és milyen hosszú egy alkalom? |  |
| K-4 | Főoldal, „Ki vár a műhelyben?” rész, és a Rólunk oldal bemutatkozása. Ezt a képet küldted:<br>Kép: `_foto-eredeti/710280881_26960892633538251_608298576195572924_n.jpg`<br>(forrás: `src/build/pages/index.html`, `src/build/pages/rolunk.html`) | Te vagy a képen, és kikerülhet a weboldalra (Főoldal és Rólunk)? |  |
| K-5 | Klára kikerült a csapatból, ahogy kérted. Három helyen szerepel még:<br>1) Rólunk, az évszámos részben: „Anyák napi páros élményfestés anyukáknak és gyerekeknek, Klárával (Art in Coaching).”<br>2) Rólunk, a lap alján, „Partnereink”: „Art in Coaching, anyák napi élményfestés”<br>3) Főoldal és Rólunk, kiemelt idézet a neved fölött: „Lelkesedésből és tervezetten dolgozunk.” (ez a mondat Klára oldalán, az artincoaching.hu-n jelent meg)<br>(forrás: `src/build/pages/rolunk.html`, `src/build/pages/index.html`) | Maradhat Klára neve, illetve az idézet ezeken a helyeken? Írd mellé számonként: marad vagy törlöm. Ha az idézet helyett saját mondatot adnál, azt is ide írhatod. |  |
| K-6 | Rólunk, az évszámos rész („Így lett a Csodabogár”), 2021-nél.<br>Most ez áll: „Elindulnak az állatasszisztált foglalkozások.”<br>(forrás: `src/build/pages/rolunk.html`) | Ezt írtad: „2021-től de. Simonnal elindulnak az állat asszisztált foglalkozások”. A „de. Simon” részt nem értettük, ezért most semleges szöveg áll ott. Kivel (vagy melyik kutyával) indultatok 2021-ben, és mi álljon itt? |  |
| K-7 | Minden oldal, ahol gyerekes fotó van. A Galéria tetején is szerepel.<br>Most ez áll: „A gyerekek arcát nem mutatjuk. A képeken a kezek, az alkotások és Zafír a főszereplők.”<br>(forrás: `src/build/pages/galeria.html`) | A MOZAIK-képeknél kérted, hogy ne látsszon a gyerekek arca. Most minden programnál így csináltuk. Maradjon így mindenhol, vagy van olyan program, ahol szülői engedéllyel mutathatunk arcot? (Ha van, a Fotók fejezetben jelöld, melyik képhez van engedély.) |  |
| K-8 | Iskolaelőkészítő oldal teteje, a rövid adatoknál.<br>Most ez áll: „Időtartam: 45 perces foglalkozások, a képességfelmérés alapján meghatározott ideig”<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | Hetente hányszor van iskolaelőkészítő foglalkozás? |  |
| K-9 | Egyéni fejlesztés oldal teteje, a rövid adatoknál („Alkalom hossza és gyakorisága”, most üres), és lejjebb az „Így haladunk együtt” résznél.<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Milyen hosszú egy egyéni foglalkozás, és hetente hányszor van? (pl. heti 1 x 45 perc) |  |
| K-10 | Főoldal, „Megismerkedünk.” lépés és a „Kérdések” rész; Kapcsolat oldal, „Az első lépés”.<br>Most ez áll: „Először Önökkel beszélgetünk, aztán játékos feladatokkal megismerjük a gyermeket. Hogy a szülő bent marad-e, azt a gyermek korához és kedvéhez igazítjuk.”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/kapcsolat.html`) | Mennyi ideig tart az első alkalom, és mennyibe kerül? (Ha a szülő bent maradásáról szóló mondat nem így van, azt is írd meg.) |  |
| K-11 | Főoldal, „Amit a szülők az első hívás előtt kérdezni szoktak” rész, és a Kapcsolat oldal „Gyakorlati kérdések” része.<br>Most ez áll: „Az árak programonként eltérnek. Az első beszélgetésen pontosan elmondjuk, mivel járna a gyermekük fejlesztése, és csak ezután döntenek.”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/kapcsolat.html`) | Kiírjuk az árakat (vagy egy ársávot) programonként? Ha igen, írd meg őket. Ha nem, maradhat ez a mondat. |  |
| K-12 | Barátságtábor oldal teteje, és a Programok oldalon a tábor kártyája. A „Mit visz haza” résznél:<br>Most ez áll: „Egy hét tóparti nyarat, amire még sokáig emlékezni fog”<br>(forrás: `src/build/pages/program-baratsagtabor.html`, `src/build/pages/programok.html`) | Napközis vagy ott alvós a tábor, hány napos (tényleg egy hét?), és hány éves gyerekeknek szól? |  |

## Főoldal

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| F-1 | „Ki vár a műhelyben?” rész: a neved alatt a végzettségeid listája (iskolapszichológus és magyar tanár, gyógypedagógus).<br>(forrás: `src/build/pages/index.html`) | Azt írtad, hogy a neved mellé nem kellenek a végzettségek. Az oldal tetejéről kivettük őket. Ebben a lejjebb lévő részben maradhat a lista, vagy innen is vegyük ki? |  |
| F-2 | „Ki vár a műhelyben?” rész, és a Rólunk oldalon a „Végzettség és képzések”: a „További képzések” sor most üres.<br>(forrás: `src/build/pages/index.html`, `src/build/pages/rolunk.html`) | Milyen további képzéseidet írjuk ki? (pl. MOZAIK, szimbólumterápia, Merész Macska, állatasszisztált terápia, egyéb) |  |
| F-3 | „Fejlesztés és visszajelzés.” lépés, és az Egyéni fejlesztés oldalon az „Így haladunk együtt” rész.<br>Most ez áll: „Kis lépésekben haladunk, a gyermek erősségeire építve. Rendszeresen elmondjuk, hol tartunk, és mit tehetnek otthon.”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/program-egyeni-fejlesztes.html`) | Milyen gyakran kapnak a szülők visszajelzést, és szóban vagy írásban? |  |
| F-4 | „Amit a szülők mesélnek”: az első vélemény aláírása. Ugyanez a vélemény az Iskolaelőkészítő oldalon is szerepel.<br>Most ez áll: „Moró Tamásné Krisztina, édesanya · Iskolaelőkészítő · Facebook-ajánlás, 2022”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/program-iskolaelokeszites.html`) | Krisztina beleegyezett, hogy a teljes nevével jelenjen meg? Ha nem, így írnánk alá: „Krisztina, egy iskolaelőkészítős kisfiú édesanyja”. |  |
| F-5 | „Amit a szülők mesélnek”: a második vélemény helye, most üres.<br>Most ez áll: „Ide kerül egy szülő véleménye a MOZAIK csoportról.”<br>(forrás: `src/build/pages/index.html`) | Tudsz küldeni egy szülői véleményt a MOZAIK-ról, a szülő engedélyével? (2-4 mondat, keresztnév, édesanya vagy édesapa) |  |
| F-6 | „Amit a szülők mesélnek”: a harmadik vélemény helye, most üres.<br>Most ez áll: „Ide kerül egy szülő véleménye a kutyás csoportról vagy a táborról.”<br>(forrás: `src/build/pages/index.html`) | Tudsz küldeni egy szülői véleményt a kutyás foglalkozásról vagy a Barátságtáborról, a szülő engedélyével? |  |
| F-7 | A vélemények alatt.<br>Most ez áll: „Önök is jártak nálunk? Örülünk, ha megírják a tapasztalataikat. Vélemény írása”<br>(forrás: `src/build/pages/index.html`) | Van a műhelynek Google-profilja (a Google Térképen), ahol értékelni lehet? Ha igen, küldd el a linkjét. |  |
| F-8 | „Amit a szülők az első hívás előtt kérdezni szoktak”, a szakértői véleményről szóló válasz. Ugyanez a Kapcsolat oldalon is.<br>Most ez áll: „Abban viszont segítünk, hogy eligazodjanak: mikor érdemes vizsgálatot kérni, hogyan készüljenek rá, és mit jelentenek a kapott vélemény javaslatai a mindennapokban.”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/kapcsolat.html`) | Így fogalmaznál? |  |
| F-9 | „Amit a szülők az első hívás előtt kérdezni szoktak”. Hasonló mondat a Rólunk oldalon („Ami itt elhangzik, köztünk marad.”) és a Kapcsolat oldalon is.<br>Most ez áll: „Amit Önök és a gyermek elmondanak, az köztünk marad. Az óvodával vagy az iskolával csak akkor vesszük fel a kapcsolatot, ha Önök ezt kérik.”<br>(forrás: `src/build/pages/index.html`, `src/build/pages/rolunk.html`, `src/build/pages/kapcsolat.html`) | Így van? Maradhat ez a mondat mindhárom helyen? |  |

## Rólunk

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| R-1 | Az oldal tetején, a neved alatt.<br>Most ez áll: „a gyerekeknek csak Margó, a Csodabogár Fejlesztő Műhely alapítója és vezetője”<br>(forrás: `src/build/pages/rolunk.html`) | Te alapítottad a műhelyt? (Ha igen, maradhat az „alapítója”.) |  |
| R-2 | Bemutatkozás, két rövid idézet a Facebook-posztjaidból. Az első az Egyéni fejlesztés, a második a Szülőkonzultáció oldalon is szerepel.<br>Most ez áll: „Büszke vagyok tanítványaimra. / Nem könnyű átírni a régi mintáinkat, de érdemes.”<br>(forrás: `src/build/pages/rolunk.html`, `src/build/pages/program-egyeni-fejlesztes.html`, `src/build/pages/program-szulokonzultacio.html`) | Kitehetjük így ezt a két mondatodat? |  |
| R-3 | A címekben (Főoldal és Rólunk): „Píri Margaréta, pszichológus és gyógypedagógus”. A végzettségeidnél viszont:<br>Most ez áll: „Okleveles iskolapszichológus és magyar tanár”<br>(forrás: `src/build/pages/rolunk.html`, `src/build/pages/index.html`) | A címekben maradhat a „pszichológus”, vagy „iskolapszichológus” legyen? |  |
| R-4 | „Végzettség és képzések” (a Főoldalon is).<br>Most ez áll: „Konstantin Filozófus Egyetem, Humán Kar, Nyitra, 1992-1997”<br>(forrás: `src/build/pages/rolunk.html`, `src/build/pages/index.html`) | Te „Nitra”-t írtál, mi magyarul „Nyitra”-t írtunk. Így jó? |  |
| R-5 | „Végzettség és képzések”: a „Korábbi munkahelyek” sor most üres.<br>(forrás: `src/build/pages/rolunk.html`) | Szeretnéd kiírni a korábbi munkahelyeidet (pl. szakszolgálat, iskola)? Ha igen, melyek ezek? |  |
| R-6 | Bemutatkozás, a te mondatod.<br>Most ez áll: „Törekszem az együttműködésre és a kapcsolattartásra a társterületek szakembereivel, a magas szintű szakmai munka és az eredményesség érdekében.”<br>(forrás: `src/build/pages/rolunk.html`) | Az eredetiben „a holisztikus szemlélet” állt. Ezt a másik leveledben használt „a magas szintű szakmai munka” kifejezésre cseréltük. Jó így? |  |
| R-7 | Bemutatkozás. Az egyik leveledben ez a mondat is szerepelt, de most nincs kint.<br>A leveledben: „Fő profilja a részképességzavarokkal élő gyermekek, az adhd-val élők fejlesztése, megsegítése, a magatartásrendezés, szorongások kezelése, állat asszisztált foglalkozások és a nyári táboroztatás.”<br>(forrás: `src/build/pages/rolunk.html`) | Szeretnéd, hogy ez bekerüljön valahová? Ha igen, hová? |  |
| R-8 | „Így lett a Csodabogár”, a bevezető.<br>Most ez áll: „A Csodabogár Fejlesztő Műhely 2016-ban alakult Tatán, és mára megyei szinten nyújt segítséget az itt élő gyermekeknek és családjaiknak.”<br>(forrás: `src/build/pages/rolunk.html`) | Honnan jött a Csodabogár név? 1-2 mondat elég. |  |
| R-9 | „A csapat és a barátaink”. Most csak a mostani csapat van fent.<br>Most ez áll: „Margaréta mellett ők segítik a munkát a műhelyben és a táborban.”<br>(forrás: `src/build/pages/rolunk.html`) | Ezt a részt átgondolandónak írtad. Csak a mostani csapat maradjon (akkor a cím „A mostani csapatunk” lehet), vagy mindenki szerepeljen, aki valaha segített? |  |
| R-10 | A csapatnál, Füredi-Balogh Anita neve alatt.<br>Most ez áll: „művészetterapeuta”<br>(forrás: `src/build/pages/rolunk.html`) | Anitánál a „művészetterapeuta” maradjon, vagy „meseterapeuta” legyen? |  |
| R-11 | A lap alján, „Partnereink”.<br>(forrás: `src/build/pages/rolunk.html`) | Vannak további partnerek (óvodák, iskolák, egyesületek), akiket kiírhatunk? |  |
| R-12 | „Gyakorlati tudnivalók” (a parkolásról és a lépcsőről a Kapcsolat résznél kérdezünk).<br>(forrás: `src/build/pages/rolunk.html`) | Melyik a legközelebbi buszmegálló, és a vasútállomásról mennyi idő alatt lehet odaérni? |  |

## Programok (az összes program egy oldalon)

*Ezen az oldalon csak két kérdés volt, és mindkettő a legfontosabbak között szerepel: a Merész Macska alkalmai (K-3) és a Barátságtábor adatai (K-12).*

## Egyéni fejlesztés

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| E-1 | „Így haladunk együtt” (az alkalmak hosszáról: lásd K-9).<br>Most ez áll: „Játékos feladatok, a gyermek tempójában.”<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Jellemzően mennyi ideig tart egy fejlesztési szakasz (hány alkalom, hány hónap)? |  |
| E-2 | „Így haladunk együtt”, és a Főoldalon a szakértői véleményről szóló kérdés.<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`, `src/build/pages/index.html`) | Kapnak a szülők tőled saját, nem hivatalos írásos összefoglalót a felmérésről vagy a fejlesztésről? |  |
| E-3 | „Egy foglalkozás íve”, a négy lépés.<br>Most ez áll: „1. Ráhangolódás egy rövid játékkal. 2. Mozgásos feladat, ami a figyelmet és a testet is „felébreszti”. 3. Asztali feladatok a gyermek céljai szerint. 4. Zárás egy olyan játékkal, ami biztosan sikerül.”<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Így épül fel egy foglalkozás? Ha nem, írd meg, hogyan. |  |
| E-4 | „Kérdések az egyéni fejlesztésről”, a „Kell otthon is gyakorolni?” kérdésnél.<br>Most ez áll: „Kapnak néhány rövid, játékos ötletet, de nem plusz házi feladatot. Tudjuk, hogy esténként már mindenki fáradt, ezért olyat adunk, ami pár perc alatt belefér a napba.”<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Így van? Ha adsz otthoni feladatot, milyet? |  |
| E-5 | „Kérdések”, a „Mennyi idő múlva lesz eredmény?” kérdésnél.<br>Most ez áll: „Van, akinél pár hónap alatt látványos a változás, és van, akinek hosszabb idő kell. Rendszeresen elmondjuk, hol tartunk, így Önök is látják a lépéseket.”<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Így fogalmaznál? |  |
| E-6 | „Kérdések”, a „Tudnak a szakértői vélemény alapján dolgozni?” kérdésnél.<br>Most ez áll: „Igen, hozzák el. A benne lévő javaslatokra építjük a fejlesztési tervet.”<br>(forrás: `src/build/pages/program-egyeni-fejlesztes.html`) | Ha a szakértői véleményben fejlesztés van előírva, azt kiválthatja vagy kiegészítheti a nálad végzett fejlesztés? Mit írjunk erről? |  |

## Iskolaelőkészítő

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| I-1 | Az oldal tetején, a rövid adatoknál a „Kezdés” sor (a heti gyakoriságról: lásd K-8).<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | Az iskolaelőkészítő jellemzően ősszel indul, vagy bármikor el lehet kezdeni? |  |
| I-2 | Az oldal tetején, a bevezető bekezdés.<br>Most ez áll: „...a figyelmet, a kéz ügyességét, a beszédet, a szociális készségek közül pedig a türelmet és a kitartást, amellyel egy feladatot végig lehet csinálni.”<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | A leveledben a „türelem” kétszer szerepelt, ezért így írtuk. Jól értettük? |  |
| I-3 | Lejjebb, a lépések fölötti cím.<br>Most ez áll: „Így halad az iskolaelőkészítő”<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | Régen ez állt itt: „Így telik az iskolaelőkészítős év”. Átírtuk, mert a hossza a felméréstől függ, nem mindig egy év. Jó így? |  |
| I-4 | „Menjen iskolába, vagy maradjon még egy évet?”<br>Most ez áll: „A hivatalos döntés jelenleg a szülő kérelmére az Oktatási Hivatalé.”<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | Végzel iskolaérettségi felmérést? (A szabályokat az indulás előtt még ellenőrizzük, mert 2027/28-tól változás várható.) |  |
| I-5 | „Kérdések az iskolaelőkészítőről”, mikor érdemes elkezdeni.<br>Most ez áll: „...a nagycsoportos év elején, hogy legyen idő a lassú, nyugodt haladásra. Ha később jutnak el hozzánk, akkor is érdemes jelentkezni, mert néhány hónap is sokat számít.”<br>(forrás: `src/build/pages/program-iskolaelokeszites.html`) | Így fogalmaznál? |  |

## MOZAIK szorongásoldó műhely

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| MO-1 | Az oldal tetején, a rövid adatoknál.<br>Most ez áll: „Forma: kis csoport”<br>(forrás: `src/build/pages/program-mozaik.html`) | Hány gyerek van egy csoportban? (Egy régi Facebook-hirdetés 6 gyereket írt.) |  |
| MO-2 | Az oldal tetején, a rövid adatoknál. (A Kapcsolat oldalon általánosan is ez áll a csoportokról.)<br>Most ez áll: „Indulás: ősszel és tavasszal, érdeklődjenek”<br>(forrás: `src/build/pages/program-mozaik.html`, `src/build/pages/kapcsolat.html`) | Így van, a MOZAIK ősszel és tavasszal indul? |  |
| MO-3 | „Mi történik a MOZAIK foglalkozásokon?”, a rész végén.<br>Most ez áll: „A program kidolgozója és felelőse: Fábiánné Harkácsi Judit, klinikai szakpszichológus, pszichoterapeuta, kiképző integratív hipnoterapeuta, kiképző művészetterapeuta.”<br>(forrás: `src/build/pages/program-mozaik.html`) | Elvégezted a MOZAIK program képzését? |  |
| MO-4 | Ugyanott. Az „akkreditált” szó most nincs kint.<br>(forrás: `src/build/pages/program-mozaik.html`) | Kiírhatjuk, hogy a MOZAIK program akkreditált? |  |
| MO-5 | „Tíz alkalom, tíz kép”.<br>Most ez áll: „Minden alkalomnak saját szimbóluma van, ezek egymásra épülnek: (1. virág ... 10. búcsú)”<br>(forrás: `src/build/pages/program-mozaik.html`) | Ebben a sorrendben követik egymást az alkalmak is? |  |
| MO-6 | „Egy 90 perces alkalom mozaikjai”.<br>(forrás: `src/build/pages/program-mozaik.html`) | Van szülői beszélgetés a csoport előtt és után, és kapnak a szülők visszajelzést? |  |
| MO-7 | „Kérdések a MOZAIK műhelyről”.<br>Most ez áll: „...ezért a csoport az elejétől a végéig együtt marad. Ha lemaradtak az indulásról, a következő csoportba szívesen várjuk.”<br>(forrás: `src/build/pages/program-mozaik.html`) | Így van, a csoport zárt, menet közben nem lehet csatlakozni? |  |
| MO-8 | A MOZAIK-ról szóló leveled vége (most nincs az oldalon). Ez a bekezdés félbeszakadt.<br>A leveledben: „A program bizonyítottan hatékony viselkedésterápiás elemeket (pl. expozíció, relaxálás, szerepjáték) foglal magába, ... a relaxálás és a különböző gyakorlato”<br>(forrás: `src/build/pages/program-mozaik.html`, `src/build/pages/program-meresz-macska.html`) | Kell ez a bekezdés az oldalra? Ha igen, írd meg a folytatását, és azt, hogy a MOZAIK-hoz vagy a Merész Macskához tartozik (a tartalma alapján inkább a Merész Macskához illik). |  |

## Merész Macska

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| MM-1 | Az oldal tetején, a rövid adatoknál (most hiányzik). A korhatárról és az alkalmakról: lásd K-2 és K-3.<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Hány éves korig várod a gyerekeket a Merész Macskára? (A műhely 16 éves korig fogad.) |  |
| MM-2 | Az oldal tetején, a rövid adatoknál (most hiányzik).<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Melyik napon és hány órakor vannak a foglalkozások, vagy mindig egyénileg egyeztetitek? |  |
| MM-3 | „Mit tanulnak a Merész Macska programban?”<br>Most ez áll: „...a The Coping Cat program magyar változata: kognitív viselkedésterápiás alapokon nyugvó, egyéni foglalkozás.”<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Milyen képzés alapján dolgozol a Merész Macska programmal, és ezt kiírhatjuk? |  |
| MM-4 | „Mit tanulnak a Merész Macska programban?”<br>Most ez áll: „Ebben a korban fontos, hogy a fiatal maga is akarja. Az első találkozón vele is megbeszéljük, mire számíthat, és mi az ő saját célja.”<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Így zajlik az első találkozó a fiatallal? |  |
| MM-5 | „Kérdések a Merész Macskáról”, a „Mi van, ha a gyermekem nem akar jönni?” kérdésnél.<br>Most ez áll: „Először megismerkedhet velünk egy kötetlen beszélgetésen, és utána dönt. Erőltetni nem fogjuk, mert a programban a saját akaratára van szükség.”<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Így van? |  |
| MM-6 | „Kérdések”, a „Megtudják az osztálytársai, hogy ide jár?” kérdésnél.<br>Most ez áll: „Csak akkor, ha ő maga elmondja. Amit a foglalkozásokon megoszt, az köztünk marad.”<br>(forrás: `src/build/pages/program-meresz-macska.html`) | Így fogalmaznál a titoktartásról? |  |
| MM-7 | „Kérdések”, a „Miben más, mint a MOZAIK?” kérdésnél (ugyanez a MOZAIK oldalon is).<br>Most ez áll: „...ahová 10 éves kortól várom azokat a gyerekeket, akiknek a hangulata tartósan nyomott.”<br>(forrás: `src/build/pages/program-meresz-macska.html`, `src/build/pages/program-mozaik.html`) | A leveledben ez állt: „hangulatilag alul működő gyerekek”. Mi így írtuk át: „akiknek a hangulata tartósan nyomott”. Jó így? |  |

## Kutyás foglalkozások Zafírral

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| KU-1 | Az oldal tetején, a rövid adatoknál.<br>Most ez áll: „Indulás: ősszel és tavasszal, érdeklődjenek”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | A Facebook szerint február végén is indult csoport. Mikor szoktak indulni a kutyás csoportok? |  |
| KU-2 | „Zafír” rész.<br>Most ez áll: „a kutyás csoporttal már a 10. születésnapját is megünnepelte”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Mikor volt Zafír 10. születésnapja, és hány éves most? |  |
| KU-3 | „Biztonság, allergia és félelem a kutyától”, és a „Kérdések” rész.<br>Most ez áll: „Zafír a Csiga-Biga Alapítvány hivatásos terápiás kutyája, és mindig a gazdájával és felvezetőjével, Halász-Szántói Emesével dolgozik.”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Mi a pontos neve Zafír terápiás vizsgájának? |  |
| KU-4 | „Biztonság, allergia és félelem a kutyától”.<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Zafír jár rendszeresen állatorvosi ellenőrzésre, és megvannak az oltásai? (Egy mondatban kiírnánk.) |  |
| KU-5 | „Biztonság, allergia és félelem a kutyától”.<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Van szabály a kézmosásra és Zafír ápolására (pl. a foglalkozások előtt)? Ha igen, mi? |  |
| KU-6 | „Biztonság” rész és a „Kérdések” rész, az allergiáról.<br>Most ez áll: „Jelezzék előre, és együtt átgondoljuk, biztonságos-e számára a részvétel. Ha nem, javaslunk egy másik programot, például a MOZAIK műhelyt.”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Van konkrét szabály, ha egy gyerek allergiás a kutyára? Vagy maradhat így? |  |
| KU-7 | „Kérdések”, a két csoport különbségéről.<br>Most ez áll: „Az óvodásoknál több a báb és a mozgás, a kisiskolásoknál több a beszélgetés és a közös problémamegoldás.”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Így van a különbség a két csoport között? |  |
| KU-8 | „Hogyan telik egy alkalom?”, az 1. lépés.<br>Most ez áll: „Köszöntjük Zafírt. Mindenki a maga módján: simogatással, integetéssel, vagy csak egy mosollyal a távolból. Aztán átismételjük a három csoportszabályt, amely mindannyiunkat véd.”<br>(forrás: `src/build/pages/program-kutyas-foglalkozasok.html`) | Ezt írtad: „a meglévő + a mindannyiunkat védő 3 csoportszabály átismétlése”. Úgy értettük, hogy Zafír köszöntése után jön a három szabály átismétlése. Jól értettük? |  |

## Barátságtábor

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| B-1 | Az oldal tetején (a forma, a napok száma és a korosztály: lásd K-12).<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Mikor lesz a 2027-es tábor (dátum)? |  |
| B-2 | Az oldal tetején.<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Pontosan hol van a tábor az Öreg-tó partján? |  |
| B-3 | „Kinek jó választás a Barátságtábor?”<br>Most ez áll: „A tábor kis létszámú és barátságos, így a csendesebb gyerekeknek is jut idő és figyelem.”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Hány gyerek jöhet egy táborba? Igaz, hogy kis létszámú? |  |
| B-4 | „Korábbi nyarak emlékei”.<br>Most ez áll: „Volt már kirándulás a Siglavy Capriola Lovardába a lovakhoz és a szerencsehozó patkókhoz, és egy „Költs okosan!” délelőtt a nagyobbaknak a pénz okos beosztásáról.”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Kint maradhat ez a két korábbi program (lovarda, „Költs okosan!”)? |  |
| B-5 | Ugyanott.<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Kiírhatjuk vendégként Kontra Viktor nevét is? |  |
| B-6 | „Minden napnak saját témája van”, a hét téma.<br>Most ez áll: „az állatok és a környezet tisztelete, a mesék világa, a biztonságunk megőrzése, közös zenélés, alkotás, csapatjátékok, mezítlábas unatkozás (szabad játék)”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Melyik napon melyik téma van? |  |
| B-7 | „Hogyan telik egy nap?” (most csak vázlat).<br>Most ez áll: „érkezés és reggeli kör, a nap témája, csapatjátékok, ebéd, szabad játék a tóparton, záró kör és hazaindulás”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Hánykor érkeznek és hánykor mennek haza a gyerekek, és így néz ki egy nap? |  |
| B-8 | „Hogyan telik egy nap?”, az ebédnél.<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Van étkezés a táborban? Ha igen, ki biztosítja? |  |
| B-9 | „Gyakorlati tudnivalók”.<br>Most ez áll: „Mit hozzon a gyermek:”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Mit hozzon magával a gyerek a táborba? |  |
| B-10 | „Gyakorlati tudnivalók”.<br>Most ez áll: „Részvételi díj:”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Mennyi a tábor részvételi díja? |  |
| B-11 | „Gyakorlati tudnivalók” és a „Kérdések” rész.<br>Most ez áll: „Jelentkezés módja és határideje:”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Mikor nyílik a jelentkezés, hogyan lehet helyet foglalni, és meddig? Ha tavasszal indul, ezt írnánk: „A jelentkezés tavasszal indul, a helyek száma korlátozott, ezért érdemes időben jelezni.” |  |
| B-12 | „Kérdések a Barátságtáborról”.<br>Most ez áll: „A tábor első napja az ismerkedésről szól, és a programok úgy épülnek fel, hogy senki ne maradjon egyedül. Sok gyerek egyedül érkezik, és barátokkal megy haza.”<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Így van az első nap? |  |
| B-13 | „Kérdések a Barátságtáborról”.<br>(forrás: `src/build/pages/program-baratsagtabor.html`) | Bárki jelentkezhet a táborba, vagy csak azok a gyerekek, akik a műhelybe járnak? |  |

## Szülőkonzultáció

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| SZ-1 | Az oldal tetején, a rövid adatoknál.<br>Most ez áll: „Kinek: szülőknek, akár mindkét szülőnek együtt”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Jöhet nagyszülő vagy nevelőszülő is? |  |
| SZ-2 | Az oldal tetején, a rövid adatoknál.<br>Most ez áll: „Forma: személyes beszélgetés”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Online is lehet konzultálni? |  |
| SZ-3 | Az oldal tetején, a rövid adatoknál: „Időtartam” (most üres).<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Milyen hosszú egy konzultáció? |  |
| SZ-4 | „Miben segít?”, a „Nevelési kérdések” téma.<br>Most ez áll: „Testvérféltékenység, határok, képernyőidő, és minden, amiben jól jönne egy szakmai beszélgetőtárs.”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Ezekkel a példákkal is foglalkozol? |  |
| SZ-5 | „Miben segít?”, most hat téma áll ott: tanulási nehézség és zavar, gyógypedagógiai tanácsadás, viselkedésrendezés, ADHD, nevelési kérdések, szorongás.<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | A leveledben a lista második sora üres maradt. Kimaradt egy téma? Ha igen, melyik? |  |
| SZ-6 | „Hogyan zajlik egy konzultáció?”<br>Most ez áll: „Van, akinek egy beszélgetés elég, és van, aki néhány hét múlva visszajön, hogy átbeszéljük, mi működött.”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Jellemzően hány alkalomra jönnek a szülők? |  |
| SZ-7 | „Kérdések a szülőkonzultációról”, az első alkalomról.<br>Most ez áll: „...általában elég, ha a szülők jönnek, így nyugodtan beszélhetnek mindenről. Ha úgy látjuk, hogy hasznos lenne megismerni a gyermeket is, megbeszéljük, mikor jöjjön.”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Így van az első alkalom? |  |
| SZ-8 | „Kérdések”, a külön élő szülőkről.<br>Most ez áll: „Mindkét szülőt szívesen várjuk, együtt vagy külön is. A gyermeknek az segít a legtöbbet, ha a felnőttek körülötte hasonló irányba húznak.”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Így fogadod a külön élő szülőket is? |  |
| SZ-9 | „Kérdések”, a hivatalos véleményről és a diagnózisról.<br>Most ez áll: „...szakértői bizottsága adhat ki, az ADHD diagnózisát pedig gyermekpszichiáter mondja ki. Abban segítünk, hogy eligazodjanak, és tudják, mi a következő lépés.”<br>(forrás: `src/build/pages/program-szulokonzultacio.html`) | Így fogalmaznál? |  |

## Galéria

*A Galériához egy kérdés tartozik, a gyerekarcokról: lásd K-7. A képekről a Fotók fejezetben kérdezünk.*

## Kapcsolat

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| KA-1 | Az oldal tetején.<br>Most ez áll: „Foglalkozások előzetes egyeztetés alapján, hétköznap délutánonként.”<br>(forrás: `src/build/pages/kapcsolat.html`) | Vannak délelőtti vagy hétvégi időpontok is? |  |
| KA-2 | A telefonszám mellett (a hívható időről: lásd Ö-2).<br>Most ez áll: „Ha foglalkozáson vagyok és nem tudom felvenni, visszahívom.”<br>(forrás: `src/build/pages/kapcsolat.html`) | Igaz ez a mondat? (Csak akkor marad, ha igen.) |  |
| KA-3 | Az e-mail cím mellett, az üzenet elküldése után („Hamarosan jelentkezünk, általában ...”), és a lépéseknél („Telefonon vagy e-mailben válaszolunk, általában ...”).<br>(forrás: `src/build/pages/kapcsolat.html`) | Általában hány munkanapon belül válaszolsz egy üzenetre vagy e-mailre? |  |
| KA-4 | Az üzenetküldő résznél („Írjanak nekünk”).<br>Most ez áll: „Az üzenetét csak Margaréta olvassa, és bizalmasan kezeljük.”<br>(forrás: `src/build/pages/kapcsolat.html`) | Valóban csak te olvasod az oldalról érkező üzeneteket? |  |
| KA-5 | A cím alatt: „Parkolás:” (most üres), és a Rólunk oldal „Gyakorlati tudnivalók” része.<br>(forrás: `src/build/pages/kapcsolat.html`, `src/build/pages/rolunk.html`) | Hol lehet parkolni a ház közelében? |  |
| KA-6 | A cím alatt: „Akadálymentesség:” (most üres), és a Rólunk oldal „Gyakorlati tudnivalók” része.<br>(forrás: `src/build/pages/kapcsolat.html`, `src/build/pages/rolunk.html`) | A tetőtéri műhely csak lépcsőn érhető el? (Ha igen, őszintén kiírjuk.) |  |
| KA-7 | A lépéseknél: „Rövid beszélgetés.”<br>Most ez áll: „Pár percben átbeszéljük, mi aggasztja Önöket, és megbeszélünk egy időpontot.”<br>(forrás: `src/build/pages/kapcsolat.html`) | Van ilyen rövid telefonos előbeszélgetés az első alkalom előtt? |  |
| KA-8 | „Az első lépés” (most nincs kiírva).<br>(forrás: `src/build/pages/kapcsolat.html`) | Általában mennyi idő alatt tudsz időpontot adni egy új családnak? (Ha néhány hét, ezt kiírnánk, mert sok szülőnek fontos.) |  |
| KA-9 | „Gyakorlati kérdések” (az árakról: lásd K-11).<br>(forrás: `src/build/pages/kapcsolat.html`, `src/build/pages/index.html`) | Van bérlet, és elfogadsz egészségpénztári kártyát? |  |
| KA-10 | „Gyakorlati kérdések” (most nincs kiírva).<br>(forrás: `src/build/pages/kapcsolat.html`) | Mi a szabály, ha egy alkalmat le kell mondani? Pótolható? |  |
| KA-11 | Az oldal tetején, a cím („Tanácstalannak érzik magukat? Beszélgessünk.”) alatt.<br>Most ez áll: „A gyermek fejlesztése mellett a kételyeik eloszlatásában is szívesen segítünk.”<br>(forrás: `src/build/pages/kapcsolat.html`) | A „Kedves Szülők! Nehézség, zavar, elakadás? TANÁCSTALANNAK ÉRZIK MAGUKAT? ... kételyeik eloszlatásában is segítségükre lesznek!” szövegedet külön blokként nem tettük be, mert nem találtunk neki jó helyet. A címe és egy mondata ide került. Így jó, vagy hová szeretnéd? |  |

## Minden oldalon közös részek (a lap alja)

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| Ö-1 | A lap alján (minden oldalon), a Rólunk oldal „Gyakorlati tudnivalók” része és a Kapcsolat oldal.<br>Most ez áll: „2890 Tata, Alkotmány u. 2.”<br>(forrás: `src/build/partials/footer.html`, `src/build/pages/rolunk.html`, `src/build/pages/kapcsolat.html`) | Egy régi katalógusban Piac tér 1. szerepel. Az Alkotmány u. 2. a helyes cím? |  |
| Ö-2 | A lap alján, a telefonszám alatt, és a Kapcsolat oldalon a telefonszám mellett.<br>Most ez áll: „Foglalkozások előzetes egyeztetés alapján.”<br>(forrás: `src/build/partials/footer.html`, `src/build/pages/kapcsolat.html`) | Mikor lehet téged telefonon hívni? (pl. hétköznap 9-17) |  |

## Cégadatok a jogi oldalakhoz

Ezek az adatok az „Impresszum” és az „Adatkezelési tájékoztató” oldalra kellenek (ezeket a lap aljáról lehet elérni). A könyvelőd biztosan tudja őket.

| Sorszám | Hol az oldalon | Kérdés | Válasz |
|---|---|---|---|
| C-1 | Impresszum („Név:”) és Adatkezelési tájékoztató („1. Ki kezeli az adatokat?”).<br>(forrás: `src/build/pages/impresszum.html`, `src/build/pages/adatkezelesi-tajekoztato.html`) | Mi a vállalkozás hivatalos neve és formája? (pl. Píri Margaréta egyéni vállalkozó, vagy egy Kft. teljes neve) |  |
| C-2 | Impresszum („Székhely:”) és Adatkezelési tájékoztató.<br>(forrás: `src/build/pages/impresszum.html`, `src/build/pages/adatkezelesi-tajekoztato.html`) | Mi a bejegyzett székhely? (Lehet más, mint a műhely címe.) |  |
| C-3 | Impresszum („Nyilvántartási szám:”).<br>(forrás: `src/build/pages/impresszum.html`) | Mi az egyéni vállalkozói nyilvántartási szám vagy a cégjegyzékszám? |  |
| C-4 | Impresszum („Adószám:”) és Adatkezelési tájékoztató.<br>(forrás: `src/build/pages/impresszum.html`, `src/build/pages/adatkezelesi-tajekoztato.html`) | Mi az adószám? |  |
| C-5 | Adatkezelési tájékoztató, „3. Meddig őrizzük az adatokat?”<br>Most ez áll: „Ha nem jön létre közös munka, az üzenetet töröljük.”<br>(forrás: `src/build/pages/adatkezelesi-tajekoztato.html`) | Mennyi idő után töröljük az oldalról érkezett üzeneteket, ha nem lesz belőlük foglalkozás? Javaslatunk: 12 hónap. |  |
| C-6 | Adatkezelési tájékoztató, a tetején: „Hatályos:”<br>(forrás: `src/build/pages/adatkezelesi-tajekoztato.html`) | Melyik naptól legyen érvényes a tájékoztató? Javaslatunk: az oldal indulásának napja. |  |

## Fotók

### a) Képek, amelyekhez szülői engedély kellene

Ezt a részt csak akkor kell kitöltened, ha a K-7-re azt írtad, hogy szülői engedéllyel mutathatunk gyerekarcot. Ahol azt írjuk, hogy „most csak egy részlete van fent”, ott egy arc nélküli kivágás már kint van, engedéllyel az egész kép kikerülhetne. Kérdés minden képnél: „Van szülői engedély, hogy ez kikerüljön?”

| Sorszám | Kép (eredeti fájl) | Mi van rajta | Válasz |
|---|---|---|---|
| FE-1 | `_foto-eredeti/8b0d2ecd-90b0-470d-aa35-6283b24dac1c.jpg` | Iskolaelőkészítő, egy gyerek arca jól látszik. |  |
| FE-2 | `_foto-eredeti/652493063_1846596459606660_4089683396786015380_n.jpg` | Kutyás csoport, gyerekek és egy felnőtt. |  |
| FE-3 | `_foto-eredeti/483621392_1545706903028952_3881187745259249544_n.jpg` | Kisfiú társasjátékkal. Most csak egy részlete van fent (a kezek). |  |
| FE-4 | `_foto-eredeti/482120005_1545707133028929_5371441926108711162_n.jpg` | Kisfiú golyós számolóval. Most csak egy részlete van fent. |  |
| FE-5 | `_foto-eredeti/481081718_1545706873028955_2103570201326250432_n.jpg` | Szemüveges kisfiú útkirakóval. Most csak egy részlete van fent. |  |
| FE-6 | `_foto-eredeti/484580843_1554220882177554_4517167985905896218_n.jpg` | Három lány Csodabogár-pólókkal. Most csak a pólók vannak fent. |  |
| FE-7 | `_foto-eredeti/982922c1-8cb6-40e9-a418-8ac2fd137368.jpg` | Tábor, kanalas játék. Most csak egy részlete van fent. |  |
| FE-8 | `_foto-eredeti/481785503_1545707153028927_4724676685826316876_n.jpg` | Gyerek névkártyával. A név miatt csak elmosva tennénk ki. |  |
| FE-9 | `_foto-eredeti/48d8a184-ca8d-4082-9773-057aa4079f41.jpg` | Tábor, gyerekek a piknikasztaloknál. |  |
| FE-10 | `_foto-eredeti/66aedbfa-8de9-4817-b10a-da7dc3afd095.jpg` | Kötélhinta, katicás pólós fiúk. |  |
| FE-11 | `_foto-eredeti/a8f00ddf-1374-442c-b9fe-e6d4821f058a.jpg` | Tábori túra katicás pólókban. Engedéllyel ez lenne a legjobb kép a Barátságtábor oldal tetejére. |  |
| FE-12 | `_foto-eredeti/1946a1b4-bdc7-4bf4-8159-c92fc5c65677.jpg` | Felnőtt gyerekekkel körben, valószínűleg te vagy az. A Rólunk oldalra tennénk. |  |
| FE-13 | `_foto-eredeti/8fd5e573-105d-436d-8711-35cc63cbb46e.jpg` | Kislány eteti Zafírt, oldalról. |  |

### b) Amit nem tudunk használni, és miért

Ezeket a képeket nem tudjuk felhasználni. Két kép miatt kérdezünk:

| Sorszám | Kép (eredeti fájl) | Miért nem / kérdés | Válasz |
|---|---|---|---|
| FN-1 | `_foto-eredeti/473386509_2125648674529982_6118100752233312296_n.jpg` | Elefántos festmény (anyák napi festéshez küldted). Kicsi a kép, és valószínűleg egy internetes mintakép.<br>**Saját ötlet volt, vagy egy internetes minta alapján készült? Helyette szívesen tennénk egy fotót az anyák napi közös festésről (kezek és festmények, arcok nélkül).** |  |
| FN-2 | `_foto-eredeti/4f0600f8-df2d-44f8-8f24-9d20aafc208c.jpg` | Macskás tusrajz (a Merész Macskához küldted). Aláírt rajz, könyvből vagy munkafüzetből.<br>**Könyvből vagy munkafüzetből való? Ha igen, más alkotása, ezért a Merész Macskához inkább saját rajzot vagy illusztrációt tennénk.** |  |

Ezeket sem tesszük ki (nincs kérdés):

- A „rombolja az idegrendszerem” feliratú rajzos kép (fe979469): más alkotása, és a hangja sem illik a szülőknek szóló oldalhoz.
- Az irodasarok (ae96dc40): rendetlen, és egy idegen plakát a fő látnivaló.
- Az életlen kutyás kép (7bd35b02): homályos, és gyerekarc is van rajta.
- A kaparós lap „Kedves Luca” felirattal (MOZAIK 2) és a füzetoldal gyereknevekkel (c49b03f5): olvasható gyereknevek miatt.
- A bekötött szemű kép (MOZAIK4): a száj és az áll felismerhető, a kérésed miatt nem tesszük ki.
- A Facebookról mentett képek gyengébb minőségűek. Ha megvan valamelyiknek az eredeti, telefonos változata, azt küldd.

### c) Két kérdés a már kint lévő képekről

| Sorszám | Kép | Kérdés | Válasz |
|---|---|---|---|
| FM-1 | `public/assets/img/foto/bejarati-ajto-tabla-700.webp` | Zöld ajtó a Csodabogár-táblával (most fent van az oldalon).<br>**Ez az utcai bejárat? Ha nem, kérnénk egy fotót a ház bejáratáról kívülről, hogy a szülők könnyen megtalálják.** |  |
| FM-2 | `public/assets/img/foto/zafir-tabor-polok-700.webp` | Mosolygó Zafír katicás pólós gyerekek között (most fent van az oldalon).<br>**Ez a táborban készült?** |  |

### d) Milyen képeket kérünk még

Ezekre a helyekre még nincs képünk. Arcok nélkül kérjük (a gyerek háttal, vagy csak a kezek), lehetőleg az eredeti, telefonos fájlt, ne a Facebookról mentve. A „Válasz” oszlopba elég: van, küldöm, vagy nincs.

| Sorszám | Hová kerülne | Milyen képet kérünk | Válasz |
|---|---|---|---|
| FK-1 | Főoldal („Ki vár a műhelyben?”), Rólunk | Te munka közben egy gyerekkel (a gyerek háttal, vagy csak a kezek) |  |
| FK-2 | Főoldal, Rólunk | Te és Zafír együtt, például egy csoportfoglalkozáson |  |
| FK-3 | Főoldal, Rólunk | Te a Barátságtáborban, az Öreg-tó partján |  |
| FK-4 | Rólunk, Szülőkonzultáció | Te az íróasztalnál, a tetőtérben, vagy jegyzetelés közben |  |
| FK-5 | Rólunk | Te a MOZAIK csoporttal körben (a gyerekek háttal) |  |
| FK-6 | Rólunk (a csapatnál) | Emese portréja, Zafírral vagy a táborban |  |
| FK-7 | Rólunk (a csapatnál) | Anita portréja, például meseterápia közben |  |
| FK-8 | Barátságtábor oldal teteje, Főoldal, Galéria | Gyerekek a tóparton háttal, a vizet nézik; mezítlábas lábak a fűben |  |
| FK-9 | Barátságtábor, Galéria | Kirándulás a lovardába, gyerekek a lovak mellett (arcok nélkül) |  |
| FK-10 | Barátságtábor, Galéria | Közös zenélés: hangszerek a fűben vagy a szőnyegen, Zafír születésnapja |  |
| FK-11 | Galéria | Meseterápia a szabadban, a fa alatt |  |
| FK-12 | Főoldal, Galéria | Gyöngyfűzés, befűzős kartonalma (kezek közelről) |  |
| FK-13 | Egyéni fejlesztés | Betűkártyák az asztalon |  |
| FK-14 | Szülőkonzultáció, Rólunk, Galéria | Polc a fejlesztő játékokkal, dobozokkal, szakkönyvekkel |  |
| FK-15 | Főoldal, Rólunk, Galéria | A színes CSODABOGÁR betűfüzér a falon |  |
| FK-16 | Galéria | Bábozás a kutyás csoportban |  |
| FK-17 | Főoldal, Galéria | Tanévzáró: gyerekrajzok, önarcképek a falon (nevek nélkül) |  |
| FK-18 | Rólunk, Galéria | Anyák napi közös festés (kezek és festmények) |  |

## Egyéb megjegyzés

(Margó szabad szöveges megjegyzése ide kerül.)

