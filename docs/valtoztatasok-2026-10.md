# Margaréta változtatási kérései (2026. október)

- **Források:**
  - PDF: `Névtelen dokumentum` (13 oldal), Benedek gyűjtötte ki benne az anyja e-mailjeit.
  - Gmail-szál: tárgy „weboldal 1” (válaszok: „Re: weboldal 1”), feladó tataifejlesztes@gmail.com, címzett Benedek. **10 üzenet**, 2026. október 2. 20:02 és október 4. 20:26 (UTC) között. Szál-id: `1a0fe36c4f6fa900`.
- **Összevetés:** a PDF szövege szinte szó szerint az e-mailek szövege. Ami csak az e-mailben van, azt a tételnél **[csak e-mail]** jelöli. Ilyen: két levélvégi mondat (nem tartalom), egy félbe szakadt bekezdés a MOZAIK-levél végén (lásd MOZAIK 11. és „Nem érthető” 3.), és az összes fotó (a PDF-ben csak „Fotó csatolva” áll).
- **Google Drive link a szálban nincs.** A fotók Gmail-csatolmányként jöttek, lásd a „Fotók” szakaszt.
- **Készült:** 2026-12-07. **Végrehajtva:** 2026-12-07 (5. munkamenet), a tételenkénti állapot a fájl végén, a „Végrehajtás állapota” részben.

Az üzenetek sorrendje (a tételeknél erre hivatkozom):

| # | Üzenet-id | Időpont (UTC) | Tartalom |
|---|---|---|---|
| E0 | `1a0fe36c4f6fa900` | okt. 2. 20:02 | „Általános rész”, a Csodabogár profilja, 27 kép csatolva |
| E1 | `1a103873c9745e04` | okt. 3. 20:48 | FŐOLDAL + az egyéni fejlesztés szövege, 1 kép |
| E2 | `1a10397a7dbfdf27` | okt. 3. 21:06 | FŐOLDAL - ISKOLAELŐKÉSZÍTŐ, 2 kép |
| E3 | `1a103bbf3af4931c` | okt. 3. 21:46 | az iskolaelőkészítő folytatása, „Képekben”, 5 kép |
| E4 | `1a103d37df7dbac7` | okt. 3. 22:12 | Kutyás foglalkozások Zafírral |
| E5 | `1a103ed707eab0e6` | okt. 3. 22:40 | a kutyás oldal folytatása, 4 kép |
| E6 | `1a106a72d82fb81d` | okt. 4. 11:22 | „Nyitó oldalon” + MOZAIK, 7 kép |
| E7 | `1a1075b067f5457f` | okt. 4. 14:39 | Margaréta bemutatkozása, „EREDMÉNYEK”, végzettségek |
| E8 | `1a1083ffe2b57245` | okt. 4. 18:49 | MERÉSZ MACSKA, 1 kép |
| E9 | `1a108992bab9b5a8` | okt. 4. 20:26 | RÓLUNK, 2 kép |

**Fontos előzetes megállapítás:** a Főoldal és az „Általános rész” kéréseinek nagy része **már szerepel** a jelenlegi forrásban (pl. „Ismerősek az alábbi mondatok?”, „Minden egy beszélgetéssel indul.”, a programok bevezető mondata). Ezeknél a Teendő: „nincs, már így van (ellenőrizve)”. Így a végrehajtó ügynök nem csinálja meg kétszer, de látja, hogy a kérés nem veszett el.

---

## Általános / több oldalt érintő

1. **Hol:** minden oldal, a márkanév · **Mit kér:** „Fejlesztő műhely - külön írni” (E1) · **Teendő:** nincs, már így van. A forrásban (`src/build/pages`, `src/build/partials`) nincs egybeírt „fejlesztőműhely” (ellenőrizve). Az új szövegekben is figyelni kell rá: Margaréta mondatközben kisbetűvel írja („A Csodabogár fejlesztő műhely 2016-ban alakult”), ezt a CLAUDE.md szerint „Csodabogár Fejlesztő Műhely” alakra kell javítani.

2. **Hol:** a Merész Macska korhatára, több fájlban: `index.html` (programkártya: „12 éves kortól”), `programok.html` („12 éves kortól”, fotóhely: „nagyobb gyerekek (12+)”), `program-mozaik.html` (GYIK „Mi a különbség…” + a JSON-LD-ben ugyanez, „Ez is érdekelheti” kártya: „12 éves kortól”, „Ha a gyermek már elmúlt 12 éves.”), `program-meresz-macska.html` (head title, H1, badge „12+”, „Korosztály: 12 éves kortól”, fotóhely, GYIK + JSON-LD), `program-szulokonzultacio.html` (2 előfordulás), `CLAUDE.md` („Merész Macska: 12 éves kortól”) · **Mit kér:** az E6-ban és az E8-ban háromszor: „A Merész Macska 10 éves kortól ajánlott”, „szorongásoldó program 10 éves kortól - egyénileg”, „ahová 10 éves kortól várom a hangulatilag alul működő gyerekeket”. Az E0-ban viszont még: „Merész macska szorongásoldó program 12 éves kortól”. · **Teendő:** a későbbi levelek alapján mindenhol 10 éves korra cserélni (a „Ha a gyermek 10 és 12 év között van, beszéljük meg…” mondatok így értelmüket vesztik, törölni kell őket). A CLAUDE.md tényét is frissíteni kell. · **Bizonytalan:** az E0 és az E6/E8 ellentmond egymásnak. Valószínű, hogy a 10 év a friss, végleges adat, de érdemes megerősíttetni (lásd „Nem érthető” 1.).

3. **Hol:** minden oldal, ahol gyerekfotó kerül ki (programoldalak „Képekben / Egy kis ízelítő” blokkja, `galeria.html`, `index.html` „Bepillantás a műhelybe”) · **Mit kér:** a MOZAIK-képeknél: „NEM LÁTSZÓDHAT A GYEREKEK ARCA” (E6). A Merész Macskánál: „Nem fotózunk ezeken a foglalkozásokon, nem lenne etikus!!!!” (E8). · **Teendő:** minden feltöltött gyerekfotón ellenőrizni, hogy nem látszik-e arc. Ha látszik, vágni vagy nem használni. A Merész Macska oldalra semmilyen gyerekfotó ne kerüljön.

4. **Hol:** `index.html` hero lead, valamint a meta description-ök (`@include head … description=`) · **Mit kér:** „A Csb-profilja összefoglalva: Komplex egyénre szabott képességfelmérés és -fejlesztés, iskolaelőkészítés, gyógypedagógiai foglalkozások - diszlexia, diszgráfia prevenció és korrekció, MOZAIK szorongásoldó program kisiskolásoknak, állatasszisztált foglalkozások, Barátságtábor - nyári táborozás” (E0). Ennek javított változata a „Nyitó oldalon:” szöveg (E6), lásd Főoldal 4. · **Teendő:** a profil a Főoldal hero leadjébe kerül (Főoldal 4.). A meta description-ök átírása nem kötelező, legfeljebb igazítható hozzá.

5. **Hol:** nincs megjelölve (jelölt hely: `src/build/partials/cta-band.html` alapszövege, vagy a Kapcsolat oldal) · **Mit kér:** E0, szó szerint: „Kedves Szülők! Nehézség, zavar, elakadás? TANÁCSTALANNAK ÉRZIK MAGUKAT? Vegyék fel velünk a kapcsolatot, ismerjék meg a CSODABOGÁR fejlesztő műhely tevékenységét TATÁN! Szakembereink gyermekük fejlesztésén kívül kételyeik eloszlatásában is segítségükre lesznek!” · **Teendő:** jelenleg sehol nincs az oldalon (a „kételyeik” szóra a keresés üres). Ha kell, a CTA-sávba vagy a Kapcsolat oldal bevezetőjébe illik, a nagybetűs részeket normál írásmóddal és a márkanevet helyesen írva. · **Bizonytalan:** Margaréta nem írta, hová kerüljön. Lehet, hogy csak a régi Facebook-profil szövege, háttéranyagnak (lásd „Nem érthető” 9.).

6. **Hol:** `index.html` („Ki vár a műhelyben?”), `rolunk.html` hero és „Bemutatkozás”, `partials/footer.html` · **Mit kér:** „"Kérlek, fogadj el olyannak, amilyen vagyok, s akkor egyre jobb leszek!" (Simon András)” (E0) · **Teendő:** nincs, a mottó már mindhárom helyen szerepel (ellenőrizve).

7. **Hol:** programoldalak FAQ-blokkjai · **Teendő (technikai):** ahol egy GYIK-válasz szövege változik (MOZAIK, Merész Macska), a fájl elején lévő JSON-LD `FAQPage` blokkban is ugyanarra kell cserélni a szöveget.

---

## Főoldal (`src/build/pages/index.html`)

1. **Hol:** hero, kicker „Csodabogár Fejlesztő Műhely · Tata · 5-16 éves gyerekeknek” és a badge „16 éves korig” · **Mit kér:** „5-16 éves korig” (E1) · **Teendő:** nincs, már így van.

2. **Hol:** hero H1 „Minden gyerek egy csodabogár. Segítünk, hogy előbújjon.” · **Mit kér:** „Minden gyerek egy csoda-bogár. Segítünk, hogy előbújjon.” (E1) · **Teendő:** nincs, a szöveg egyezik. · **Bizonytalan:** Margaréta kötőjellel írta („csoda-bogár”). Valószínűleg csak gépelés. A márkanév egybeírt „Csodabogár”, ezért maradjon egybeírva.

3. **Hol:** hero, a lead és a név környéke („…Tatán, Píri Margaréta vezetésével.”) · **Mit kér:** „Sztem itt a nevem mellé nem kellenek a végzettségek: + Píri Margaréta - Margó” (E1) · **Teendő:** a hero-ban már nincs végzettség a neve mellett, ez kész. Ha a „+ Píri Margaréta - Margó” azt jelenti, hogy a becenév is kerüljön a név mellé, akkor a lead így alakulhat: „Píri Margaréta (Margó) vezetésével”. · **Bizonytalan:** nem egyértelmű, hogy a „Margó” betoldást kéri-e, vagy csak leírta, mi áll ott. Az sem világos, hogy a lejjebb lévő „Ki vár a műhelyben?” szakaszra is vonatkozik-e (H2: „Píri Margaréta, pszichológus és gyógypedagógus”, alatta a `creds` végzettséglista). Lásd „Nem érthető” 8.

4. **Hol:** hero lead („Gyógypedagógiai fejlesztés, szorongásoldó csoportok, iskolaelőkészítés és kutyás foglalkozások Tatán, Píri Margaréta vezetésével. Foglalkozásainkon a gyermek erősségeire támaszkodva…”) · **Mit kér:** E1: „Gyógypedagógiai fejlesztések, ....Foglalkozásainkon a gyermek erősségeire támaszkodva, a kis lépések elvét követve segítjük az elakadások feloldását.” Később, az E6-ban, „Níyitó oldalon:” címmel a végleges változat: „Komplex egyénre szabott képességfelmérés és -fejlesztés, iskolaelőkészítés, gyógypedagógiai foglalkozások - diszlexia, diszgráfia prevenció és korrekció, MOZAIK szorongásoldó program kiscsoportban, állatasszisztált foglalkozások, nyári tábor. Foglalkozásainkon a gyermek erősségeire támaszkodva, a kis lépések elvét követve segítjük az elakadások feloldását.” · **Teendő:** a hero lead helyére az E6-os szöveg kerül. Az E1-es „....” azt jelentette, hogy az eleje után a meglévő szöveg folytatódik a kedvelt mondattal, de ezt az E6 felülírta. · **Bizonytalan:** az új szövegből kimarad a „Tatán” és a „Píri Margaréta vezetésével”. Kérdés, hogy ezeket hozzá kell-e tenni (a hero máshol is mondja: kicker „Tata”). Hosszú, felsorolásszerű mondat, mobilon is ellenőrizni kell.

5. **Hol:** hero, a gombok alatti `hero__micro` („Minden egy beszélgetéssel indul.”) · **Mit kér:** „Egy beszélgetés még semmire nem kötelezi Önöket. - helyette: Minden egy beszélgetéssel indul. Ide ne írjunk díjat még sztem.” (E1) · **Teendő:** nincs, már így van. A régi mondat sehol nincs a forrásban, és a hero-ban nincs díj (ellenőrizve).

6. **Hol:** hero `hero__trust` pirulák és a „A Csodabogár számokban” statisztika · **Mit kér:** „10 éve Tatán közel 1000 gyerek 10 nyári tábor”, „10 nyári tábor az Öreg-tó partján” (E1) · **Teendő:** nincs, már így van.

7. **Hol:** `home.ismeros` H2 „Ismerősek az alábbi mondatok?” · **Mit kér:** „Ismerős ez? Talán Önök is mondták már valamelyiket. Helyette: Ismerősek az alábbi mondatok?” (E1) · **Teendő:** nincs, már így van.

8. **Hol:** `home.ismeros`, a `reassure` kártya: H3 „Kedves Szülők! Nincsenek egyedül.” és a bekezdés „A fenti helyzetek nagyon sok családban ismerősek. A gyermek nem lusta és nem rossz, talán csak valami most nehezebben megy neki. Az első szülőkonzultáción igyekszem…” · **Mit kér:** „Kedves SZülő! Nem rontott el semmit és nincsen egyedül. A fenti helyzetek nagyon sok családban ismerősek. ........Talán valami most nehezebben megy neki. Az első szülőkonzultáción igyekszem megismerni gyermeküket, Önöket, az oktatással- neveléssel kapcsolatos gondolataikat és érzéseiket, hogy kirajzolódhasson, milyen szükségletek húzódhatnak meg a háttérben és én miben és hogyan tudok gyermeküknek közvetve vagy közvetlenül segíteni.” (E1) · **Teendő:** nincs, a bekezdés tartalmilag már így van. A „........” helyén a meglévő szöveg áll („A gyermek nem lusta és nem rossz,”). · **Bizonytalan:** a címben szándékosan nem az ő változata szerepel. A CLAUDE.md tiltja a „nem rontott el semmit” fordulatot, ezért lett „Kedves Szülők! Nincsenek egyedül.” Ez marad, de Benedeknek érdemes tudnia, hogy Margaréta ezt a mondatot kérte.

9. **Hol:** „Programjaink / Melyik segíthet most leginkább?” bevezető bekezdés · **Mit kér:** „Itt röviden bemutatjuk mind a hét programot, a részleteket az aloldalakon találják” helyett „Az alábbiakban röviden bemutatjuk programjainkat, melyekről részletesen az aloldalakon olvashatnak:” (E1) · **Teendő:** nincs, már így van (a bekezdés második mondata). · **Bizonytalan:** előtte áll egy mondat („Van gyerek, akinek egyéni figyelem kell…”), amit Margaréta nem említett. Maradhat.

10. **Hol:** programkártya „Egyéni fejlesztés”, meta „5 éves kortól” · **Mit kér:** „Egyéni fejlesztés: 5 éves kortól” (E1) · **Teendő:** nincs, már így van. Az utána következő hosszú szöveg az egyéni fejlesztés aloldalára vonatkozik, lásd ott.

11. **Hol:** programkártya „Merész Macska”, meta „12 éves kortól” · **Mit kér:** lásd Általános 2. · **Teendő:** 10 éves korra cserélni, ha megerősítették.

---

## Rólunk (`src/build/pages/rolunk.html`)

1. **Hol:** „Bemutatkozás” szakasz (`#margareta`), a H2 „Píri Margaréta, pszichológus és gyógypedagógus” alatti bekezdések („Margaréta két szakmát hozott magával a műhelybe…”, „A foglalkozásain sok a játék…”, „Fontos neki a szülőkkel való kapcsolat…”) és a cetli „Margarétától kérdezendő: 3-4 személyes mondat…” · **Mit kér:** „A bemutatkozó részt átírtam kicsit:” (E9), szó szerint: „Számomra a Csodabogár mindaz, amit tanultam, tapasztaltam, a gondolataim, az érzéseim, ötleteim, az időm. Munkám igazi értékét talán az adja, hogy a három területen - magyar nyelv és irodalom, pszichológia, gyógypedagógia - megszerzett elméleti és szakmai tapasztalataim révén a fejlesztendő, megsegítendő vagy alulműködő területet több szempontból látva, vizsgálva, komplexen tudom kezelni a nehézséget, elakadást, mely által hatékonyabb, eredményesebb a munkám. Mindez a pedagógiai alapelvek következetes betartásával válik teljessé.” · **Teendő:** Margaréta első személyű bemutatkozása a Bemutatkozás szakaszba kerül. Ez kiváltja a „3-4 személyes mondat” cetlit. A korábbi változatát (E7: „Jelenlegi munkám igazi értékét az adja…”) ez felülírja. · **Bizonytalan:** nem írta, hogy a mostani harmadik személyű bekezdések törlődjenek-e. Javaslat: az ő szövege kerüljön előre, idézetként vagy „én”-hangú bekezdésként, a harmadik személyű szöveg pedig rövidüljön, hogy ne ismételje.

2. **Hol:** „Így lett a Csodabogár” (`#tortenet-cim`), a cetli „Margarétától kérdezendő: hogyan indult a műhely, és honnan jött a Csodabogár név? (2-3 mondat)” · **Mit kér:** az E9 második bekezdése, szó szerint: „A Csodabogár fejlesztő műhely 2016-ban alakult, mára megyei szinten nyújt segítséget az itt élő gyermekeknek és családjaiknak. Törekszem az együttműködésre és kapcsolattartásra a társterületek szakembereivel a holisztikus szemlélet és az eredményesség érdekében.” · **Teendő:** a bekezdés a Bemutatkozás végére vagy a „Így lett a Csodabogár” bevezetőjébe kerül (márkanév: „Csodabogár Fejlesztő Műhely”). A cetli részben megválaszolt: az indulás éve megvan, a név eredete nincs. · **Bizonytalan:** a „holisztikus” szót a CLAUDE.md AI-szagúnak tartja és kerülendőnek írja, de ez Margaréta saját mondata. Döntés kell, hogy maradjon-e. Az E7 korábbi változatában ehelyett ez állt: „a magas szintű szakmai munka érdekében”.

3. **Hol:** Bemutatkozás, „Végzettség és képzések” (`creds` lista: „Pszichológus · Adat kell: egyetem, év”, „Gyógypedagógus · Adat kell: szakirány, intézmény, év”, „További képzések”, „Korábbi munkahelyek”) · **Mit kér:** E7, szó szerint: „Felsőfokú végzettségeim: Nyugat-magyarországi Egyetem Apáczai Csere János Kar Győr, 2013-2016 Gyógypedagógus - tanulásban akadályozottak szakirány / Konstantítn Filozófus Egyetem Nitra , 1992-1997 Humán Kar Okleveles magyar tanár Okleveles iskolapszichológus” · **Teendő:** a lista így alakul: „Gyógypedagógus, tanulásban akadályozottak szakirány: Nyugat-magyarországi Egyetem, Apáczai Csere János Kar, Győr (2013-2016)”, „Okleveles iskolapszichológus és okleveles magyar tanár: Konstantin Filozófus Egyetem, Humán Kar, Nyitra (1992-1997)”. A „További képzések” és a „Korábbi munkahelyek” cetli marad, ezekre nem jött válasz. · **Bizonytalan:** (a) a „Konstantítn” nyilván elírás, a helyes név „Konstantin Filozófus Egyetem”. (b) Margaréta „Nitra”-t írt, magyar szövegben a „Nyitra” a szokásos, ez egyeztetendő. (c) Az oldal mindenhol „pszichológus” címet használ, a végzettsége viszont „okleveles iskolapszichológus”. Visszakérdezendő, melyik megnevezést szeretné (lásd „Nem érthető” 7.).

4. **Hol:** Bemutatkozás / „Így lett a Csodabogár” · **Mit kér:** E7, a korábbi változat „EREDMÉNYEK” részéből, ami az E9-ben már nincs benne: „Tanulmányaim és tapasztalataim eredménye a 2016-ban alakult Csodabogár fejlesztő műhely, mely mára megyei szinten nyújt segítséget az itt élő gyermekeknek és családjaiknak. Fő profilja a részképességzavarokkal élő gyermekek, az adhd-val élők fejlesztése, megsegítése, a magatartásrendezés, szorongások kezelése, állat asszisztált foglalkozások és a nyári táboroztatás. Együttműködöm és folyamatos kapcsolatot tartok a társterületek szakembereivel a magas szintű szakmai munka érdekében.” · **Teendő:** nem kell beépíteni, mert az E9 „átírtam kicsit” változata ezt felülírja. A „Fő profilja…” mondat felhasználható lenne. · **Bizonytalan:** az E7 nincs oldalhoz rendelve (a MOZAIK és a Merész Macska levél között jött). Lehet, hogy a Főoldal „Ki vár a műhelyben?” szakaszába szánta. Lásd „Nem érthető” 6.

5. **Hol:** „Így lett a Csodabogár”, idővonal (`ol.timeline`) · **Mit kér:** E9, szó szerint: „2016 - megalakult a Csodabogár / 2021-től de. Simonnal elindulnak az állat asszisztált foglalkozások / 2017 - első nyári tábor az Öreg-tó partján / 2016 - elindul a Csodabogár facebook oldala, ahol igyekszünk hasznos tartalmakat megosztani a szülőkkel / 2025 - első Mozaik-csoport / 2022 - 2024 Anyák- napi páros élményfestés / 2022 - 2023 - Légy a saját hősöd! - művészetterápiás, önismereti csoport kamaszoknak” · **Teendő:** az idővonal időrendben:
   - 2016: Megalakul a Csodabogár Fejlesztő Műhely. A „?” évszám és az „Adat kell: év” cetli helyére.
   - 2016: Elindul a Facebook-oldal. Szövege Margaréta szerint: „ahol igyekszünk hasznos tartalmakat megosztani a szülőkkel”. Ez a mostani „szinte naponta megosztjuk a műhely mindennapjait” helyére kerül.
   - 2017: Az első Barátságtábor az Öreg-tó partján. A „2016 vagy 2017” és az „Ellenőrizendő: melyik év?” cetli törlendő.
   - 2021: Elindulnak az állatasszisztált foglalkozások. A mostani „Zafír érkezésével elindulnak a kutyás foglalkozások” helyére, a cetli törlendő. A „de. Simonnal” részt lásd lent.
   - 2022-2023: „Légy a saját hősöd!”, művészetterápiás, önismereti csoport kamaszoknak. Ez **új elem**.
   - 2022-2024: Anyák napi páros élményfestés. A mostani „Hagyomány lesz… Klárával (Art in Coaching)” helyére, a cetli törlendő.
   - 2025: Az első MOZAIK-csoport. A cetli törlendő.
   - 2026: a meglévő záró elem („A tizedik nyári tábor…”) maradhat, Margaréta nem említette.

   **Bizonytalan:** (a) „de. Simonnal”: nem érthető (talán „dr. Simon”, vagy egy korábbi terápiás kutya neve). Amíg nem tisztázott, a név maradjon ki, lásd „Nem érthető” 2. (b) Az anyák napi élményfestésnél Klára neve maradjon-e (lásd Rólunk 9.).

6. **Hol:** „A csapat és a barátaink” (`#csapat-cim`), a bevezető bekezdés és a cetli „Adat kell: közölhető munkatársak” · **Mit kér:** „A csapat és barátaink - EZ A RÉSZ ÁTGONDOLANDÓ, H KI KERÜLJÖN IDE. VAGY MINDENKI VAGY "CSAK" A JELENLEGIEK, DE AKKOR ÚGY KELL KIÍRNI” (E9) · **Teendő:** a lenti kártyákat a 7-12. tétel szerint kell átírni. A szakasz koncepcióját (mindenki, vagy csak a jelenlegiek, és akkor ezt a címnek vagy a bevezetőnek jeleznie kell) Benedeknek és Margarétának kell eldöntenie. · **Bizonytalan:** igen, lásd „Nem érthető” 5.

7. **Hol:** csapatkártya „Píri Margaréta”, `team-card__role` „pszichológus, gyógypedagógus, a műhely vezetője” és „A foglalkozások többségét ő tartja, és ő az első, akivel a szülők beszélnek.” · **Mit kér:** „Píri Margaréta - egyéni foglalkozások, ill. a csoportfoglalkozások szakmai vezetője” (E9) · **Teendő:** a szerep- vagy leírássor: „az egyéni foglalkozások, illetve a csoportfoglalkozások szakmai vezetője”. · **Bizonytalan:** nem írta, hogy a „pszichológus, gyógypedagógus, a műhely vezetője” sor törlődjön-e. Javaslat: maradjon, és a leírás cserélődjön.

8. **Hol:** csapatkártya „Zafír”, a „A Csiga-Biga Mozgás- és Képességfejlesztő Alapítvány terápiás kutyája. A kutyás csoportok kedvence, aki mindenkit ugyanazzal a nyugalommal fogad.” bekezdés · **Mit kér:** „Zafír - A Csiga-Biga Mozgás- és Képességfejlesztő Alapítvány terápiás kutyája. A TÖBBI TÖRLENDŐ!!!!!” (E9) · **Teendő:** a második mondat („A kutyás csoportok kedvence…”) törlendő. A „Szia! Én vagyok Zafír.” buborék, a „terápiás kutya (golden retriever)” sor és a link maradhat. · **Bizonytalan:** kis mértékben. A „többi” értelmezésem szerint Zafír kártyájának további szövegére vonatkozik, nem a többi csapattagra, hiszen utána őket is felsorolja.

9. **Hol:** csapatkártya „Halász-Szántói Emese” (role: „Zafír felvezetője”, cetlik: „Ellenőrizendő: név”, „Adat kell: 1 mondat róla”) · **Mit kér:** „Halász- Szántói Emese - Zafír, a terápiás kutya, és testvére, Csillag, a leendő terápiás kutya gazdája, gyógypedagógiai asszisztens” (E9) · **Teendő:** a név marad „Halász-Szántói Emese” (a kutyás levélben, E4-ben is így írta). A szerep: „gyógypedagógiai asszisztens”, a leírás: „Zafír, a terápiás kutya és testvére, Csillag, a leendő terápiás kutya gazdája.” Mindkét cetli törlendő.

10. **Hol:** csapatkártya „Emese” (cetli: „Ellenőrizendő: azonos személy?”, role: „a Barátságtábor társszervezője”, „Nyaranta vele együtt szervezzük a tóparti napokat.”) · **Mit kér:** „Villám Emese - a Barátságtábor segítője, képzésben lévő pszichológus, művészetterapeuta” (E9) · **Teendő:** a név „Villám Emese”, a szerep „a Barátságtábor segítője, képzésben lévő pszichológus, művészetterapeuta”. A „társszervező” szó és a „Nyaranta vele együtt szervezzük…” mondat törlendő vagy igazítandó, a cetli is törlendő. A Barátságtábor oldalon a „A tábort Margaréta és Emese közösen szervezik.” mondatot is igazítani kell, lásd Barátságtábor 2.

11. **Hol:** csapatkártya „Kati” (logopédus) · **Mit kér:** „Kati - TÖRLENDŐ!” (E9) · **Teendő:** a kártya törlendő. A Főoldal szülői véleményében („…valamint Katinak a logopédiáért!”) a név idézetként maradhat, az a szülő szövege.

12. **Hol:** csapatkártya „Füredi-Balogh Anita” (role: „művészetterapeuta”, „A Barátságtábor meseterápiás foglalkozásainak vezetője.”, cetli: „Ellenőrizendő: név”) · **Mit kér:** „Füredi-Balogh Anita - a Barátságtáborokban rendszeresen tart meseterápiás foglalkozásokat” (E9) · **Teendő:** a leírás: „A Barátságtáborokban rendszeresen tart meseterápiás foglalkozásokat.” A név így helyes, a cetli törlendő. · **Bizonytalan:** a „művészetterapeuta” szerepet Margaréta nem írta. Maradjon, vagy legyen „meseterápia”?

13. **Hol:** csapatkártya „Klára” (partner · Art in Coaching) · **Mit kér:** „Klára - törlendő” (E9) · **Teendő:** a kártya törlendő. · **Bizonytalan:** a lap alján a „Partnereink” sávban marad-e az „Art in Coaching, anyák napi élményfestés”, és az idővonalon Klára neve. Lásd „Nem érthető” 4.

14. **Hol:** fotóhely „Fotó: nagy portré Margarétáról…” (`collage--rich`, első polaroid), illetve a csapatkártya „Portré: Margaréta” · **Mit kér:** az E9-ben (Rólunk) két kép jött szöveges utalás nélkül, lásd Fotók. · **Teendő:** a `710280881_…_n.jpg` egy mosolygó nő portréja téglafal előtt, valószínűleg Margaréta. Ha ő az, ez kerülhet a portré helyére. Az `473386509_…_n.jpg` egy festmény (két elefánt naplementében, ecsetekkel), valószínűleg az anyák napi páros élményfestés mintaképe. Ez a „Fotó: közös festés anyák napján” fotóhelyre illik. · **Bizonytalan:** egyik képhez sem írt magyarázatot.

---

## Programok (áttekintő) (`src/build/pages/programok.html`)

1. **Hol:** „Merész Macska” sor: pirula „12 éves kortól”, cetli „Adat kell: forma, alkalmak száma”, fotóhely „nagyobb gyerekek (12+) csoportban beszélgetnek”, szöveg „Nagyobb gyerekeknek és kamaszoknak…” · **Mit kér:** E8: „szorongásoldó program 10 éves kortól - egyénileg”, „Nem fotózunk ezeken a foglalkozásokon” · **Teendő:** a pirula „10 éves kortól”, a meta-listába kerüljön „egyéni”. A cetliből a forma megválaszolt, az alkalmak száma nem, ezért maradjon „Adat kell: alkalmak száma”. A csoportos gyerekfotó helyére illusztráció vagy semleges kép kell. A szűrő-tagek (`data-tags="nagyobb"`) a 10 éveseket a „kisiskolás” szűrőbe is beengedhetik. · **Bizonytalan:** az életkort lásd Általános 2.

2. **Hol:** „MOZAIK szorongásoldó műhely” sor · **Teendő:** nincs külön kérés. A szövege összhangban van az E6-tal.

---

## Egyéni fejlesztés (`src/build/pages/program-egyeni-fejlesztes.html`)

Margaréta ezt a FŐOLDAL részeként küldte (E1), a „Programjaink / Egyéni fejlesztés: 5 éves kortól” kártya után. A szöveg viszont szinte szó szerint az aloldal „Mi történik a foglalkozásokon?” szakasza, ezért ide tartozik.

1. **Hol:** „Mi történik a foglalkozásokon?” (`#mit-cim`), 1. bekezdés („Minden a gyermek képességeinek felmérésével kezdődik. Játékos feladatokkal megnézzük…”) · **Mit kér:** „Minden a gyermek képességeinek felmérésével kezdődik. ....mi az, ami könnyebben megy és melyek az alul működő területek. Ezekből áll össze a gyermek fejlődési profilja, amire kidolgozom a fejlesztési tervet.” · **Teendő:** nincs, már így van. A „....” helyén a meglévő mondatrész áll („Játékos feladatokkal megnézzük, hogyan mozog, figyel, emlékszik, hall és lát a gyermek:”).

2. **Hol:** ugyanott, 2. bekezdés („A fejlesztő tevékenység nem a mechanikus gyakorlásról szól. …a figyelmet és a kéz ügyességét.”) · **Mit kér:** a bekezdés végére: „Ezért kerül elő nálunk olyan sokszor a gyöngyfűzés, a befűzős kartonalma, a gumis tüskés labda vagy a rajzszeges parafatábla.” · **Teendő:** a mondatot a 2. bekezdés végére kell illeszteni. · **Bizonytalan:** a CLAUDE.md szerint „ne legyenek aprólékos eszközfelsorolások”, ezért hiányzik most. Margaréta viszont kifejezetten beküldte. Döntés kell (lásd „Nem érthető” 10.).

3. **Hol:** ugyanott, a 2. és a 3. bekezdés („A kis lépések elve azt jelenti…”) között · **Mit kér:** új bekezdés, szó szerint: „Diszlexia és diszgráfia esetén két úton dolgozunk. Óvodás korban megelőzünk: erősítjük azokat a képességeket, amelyekre később az olvasás épül. Ha a nehézség már megjelent, lépésről lépésre újraépítjük az olvasás és az írás alapjait.” · **Teendő:** új bekezdésként beilleszteni. Jelenleg nincs az oldalon, csak a szószedet „Prevenció és korrekció” pontja mondja hasonlóan.

4. **Hol:** ugyanott, 3. bekezdés („A kis lépések elve azt jelenti… Dolgozunk a feladat- és kötelességtudattal is…”) · **Mit kér:** ugyanez a szöveg (E1) · **Teendő:** nincs, már így van.

5. **Hol:** fotóhelyek: hero („Fotó: Margaréta és egy gyerek az asztalnál…”) vagy a „Mi történik” melletti polaroid („Fotó: fejlesztő eszközök az asztalon”, felirat: „az eszköztárunk”) · **Mit kér:** „Fotó csatolva.” (E1) · **Teendő:** az E1 csatolmánya, a `481080935_1545707093028933_6583310101018572938_n (1).jpg` kerüljön be (feldolgozva, webp-ben). · **Bizonytalan:** nem írta, melyik helyre. Javaslat: ha eszközök vagy kezek látszanak rajta, az „az eszköztárunk” polaroid. Gyerekarc nem látszhat.

---

## Iskolaelőkészítő (`src/build/pages/program-iskolaelokeszites.html`)

Az E2 címe „FŐOLDAL - ISKOLAELŐKÉSZÍTŐ”, az E3-é „az előző folytatása még (nem görgettem lejjebb)”. A pontok (Játékos felmérés, Rendszeres egyéni foglalkozások, Közös átbeszélés, Képekben) az aloldal szakaszaival egyeznek.

1. **Hol:** hero lead („Egyéni foglalkozások nagycsoportos óvodásoknak. Játékosan erősítjük azt, amire az iskolapadban szükség lesz: a figyelmet, a kéz ügyességét, a beszédet és azt a türelmet, amivel egy feladatot végig lehet csinálni.”) · **Mit kér:** szó szerint: „Egyéni, komplex fejlesztő foglalkozások nagy csoportos óvodásoknak. Játékosan fejlesztjük azokat a képességterületeket, melyekre az iskolapadban szükség lesz: a figyelmet, a kéz ügyességét, a beszédet és azt a türelmet, ill. a szociális készségterületről pl. a türelmet, kitartást, amivel egy feladatot végig lehet csinálni. Képességfelmérés előzi meg.” · **Teendő:** a lead cseréje. Az „Egyéni, komplex fejlesztő foglalkozások” kezdés és a „Képességfelmérés előzi meg.” zárás új. · **Bizonytalan:** a „türelmet” kétszer szerepel. Valószínűleg a régi „és azt a türelmet” bennmaradt, és helyette ezt akarta: „…a figyelmet, a kéz ügyességét, a beszédet, illetve a szociális készségek közül például a türelmet és a kitartást, amivel egy feladatot végig lehet csinálni.” Ezt az értelmezést jelezni kell Benedeknek. Az „ill.” és a „pl.” kiírva jobb.

2. **Hol:** hero gyors tények: „Időtartam · Adat kell: hossz, gyakoriság, hány hónap” · **Mit kér:** „Időtartam: 45 perces foglalkozások” (E2), és „a képességfelmérés alapján meghatározott ideig” (E3) · **Teendő:** „Időtartam: **45 perces** foglalkozások”. A cetli rövidül: a heti gyakoriság nem derült ki. A „hány hónap” helyett szerepelhet: „a képességfelmérés alapján meghatározott ideig”. · **Bizonytalan:** a heti gyakoriság nincs megadva.

3. **Hol:** „Így telik az iskolaelőkészítős év”, 2. lépés: „Játékos felmérés · Megnézzük, mi megy már könnyen… · Adat kell: hogyan, mennyi idő?” · **Mit kér:** „Játékos felmérésnél: 3 alkalommal 45 percben” (E3) · **Teendő:** a lépés szövegébe: „3 alkalommal, alkalmanként 45 percben.” A cetli törlendő.

4. **Hol:** ugyanott, 3. lépés: „Rendszeres egyéni foglalkozások · Adat kell: gyakoriság, hossz” · **Mit kér:** „Rendszeres egyéni foglalkozások: 45 perc / alkalom - a képességfelmérés alapján meghatározott ideig” (E3) · **Teendő:** a szöveg: „Alkalmanként 45 perc, a képességfelmérés alapján meghatározott ideig.” A cetli törlendő, vagy „gyakoriság”-ra szűkítendő.

5. **Hol:** ugyanott, 4. lépés: „Közös átbeszélés félúton és év végén · Elmondjuk, mit látunk, és segítünk a döntésben… · Ellenőrizendő: van-e?” · **Mit kér:** „Közös átbeszélés: Helyette: Konzultáció: igény szerint, a fejlesztő folyamat részeként / zárásaként. Átbeszéljük a fejlesztés menetét, az idegrendszer érési folyamatainak komplex támogatását, szülői hatékonyság lehetőségeit.” (E3) · **Teendő:** a lépés címe „Konzultáció”, a szöveg: „Igény szerint, a fejlesztő folyamat részeként vagy zárásaként. Átbeszéljük a fejlesztés menetét, az idegrendszer érési folyamatainak komplex támogatását és a szülői hatékonyság lehetőségeit.” A cetli törlendő. · **Bizonytalan:** az egyéni fejlesztés oldalon van egy hasonló „Visszajelzés és közös átbeszélés” lépés. Margaréta azt nem említette, ott maradjon a mostani szöveg, amíg nem kéri.

6. **Hol:** „Mit csinálunk az iskolaelőkészítőn?” melletti polaroid („Fotó: nagycsoportos gyerek ritmust tapsol vagy fűz az asztalnál”) vagy a hero · **Mit kér:** „Fotó: csatolva” (E2) · **Teendő:** az E2 két csatolmánya (`483621392_…_n (1).jpg`, `482120005_…_n (1).jpg`) közül az egyik ide kerül. A hero illusztráció (ceruzás fiú) maradhat. · **Bizonytalan:** melyik kép melyik helyre. Gyerekarc nem látszhat.

7. **Hol:** „Képekben / Egy kis ízelítő” (`mini-gallery`, 4 fotóhely: ceruzafogás, gombfűzés, formák/betűk, ritmusjáték) · **Mit kér:** „Képekben” (E3, öt kép csatolva) · **Teendő:** az E3 képei kerülnek a 4 fotóhely helyére. Ha 5 kép kell, a lista bővíthető. A feliratokat a képek tartalmához kell igazítani.

---

## MOZAIK szorongásoldó műhely (`src/build/pages/program-mozaik.html`)

1. **Hol:** „Mi történik a MOZAIK foglalkozásokon?” jobb oldala: `story-card` „Egy valódi alkalomból” és alatta a polaroid „Fotó: az üveglapra festett közös erdő, közelről” (felirat: „a Hallgatag erdő”) · **Mit kér:** „A MOZAIK-programhoz küldöm csatolmányban az üveg-képet.” (E6) · **Teendő:** az `ERDŐ.jpg` (E6) kerüljön a polaroidba. Megnéztem: üveglapra festett színes formák aranykontúrral, két gyerekkéz fest. Arc nem látszik, a bal felső sarokban egy hajtincs. A `index.html` galéria és a `galeria.html` „üveglapra festett erdő” fotóhelyére is mehet.

2. **Hol:** „Tíz alkalom, tíz kép” (`#menet-cim`), a bevezető „A tíz kép közül néhány:”, a `symbols` lista (Rét + cetli „Ellenőrizendő: hányadik?”, Víz, Erdő, 7 db „?”), a cetli „Margarétától kérdezendő: a többi 7 szimbólum, sorrendben” · **Mit kér:** „moZAIKNÁL 10 ALKALOM TÍZ KÉP: virág, rét, víz, hegy, erdő, ház, barlang, álom, világunk, búcsú” (E6) · **Teendő:** a lista sorrendben: 1. Virág, 2. Rét, 3. Víz, 4. Hegy, 5. Erdő, 6. Ház, 7. Barlang, 8. Álom, 9. Világunk, 10. Búcsú. A „?” csempék és mindkét cetli törlendő. A bevezető: „Minden alkalomnak saját szimbóluma van, ezek egymásra épülnek:”, a „néhány” szó kimarad. A szimbólumokhoz ikon kellhet (virág, hegy, ház, barlang, álom, világ, búcsú). · **Bizonytalan:** a sorrend a felsorolásé, Margaréta nem írta ki, hogy ez az alkalmak sorrendje is. Nagyon valószínű, de nem kimondott.

3. **Hol:** „Egy 90 perces alkalom mozaikjai” (`menet-sub`, 6 lépés: Érkezés és ráhangolódás / A nap képe / Mozgás és közös játék / Alkotás / Zene, ritmus, hangszerek / Relaxáció és búcsúzó kör, cetli: „Ellenőrizendő: így épül fel?”) · **Mit kér:** „A 90 perc mozaikjai: bevezető gyakorlatok / mozgás, zene / relax / dramatikus játék / alkotás / mese” (E6) · **Teendő:** a 6 lépés ebben a sorrendben: 1. Bevezető gyakorlatok, 2. Mozgás, zene, 3. Relax(áció), 4. Dramatikus játék, 5. Alkotás, 6. Mese. A rövid magyarázó `<p>` sorok törlendők vagy igazítandók, a cetli törlendő. A „Mi történik” 2. bekezdésének felsorolása („Mese, mozgás, közös játék, alkotás, zene és relaxáció”) kiegészíthető a „dramatikus játékkal”. · **Bizonytalan:** a „bevezető gyakorlatok / mozgás, zene” lehet egyetlen lépés is („bevezető gyakorlatok: mozgás, zene”). A per-jelek alapján 6 lépés, ez pont kitölti a mostani 6 helyet.

4. **Hol:** „Mit visz haza a gyermek a tíz alkalomból?” (`#eredmeny-cim`, eyebrow „Amit hazavisz”, `gain-grid` 6 elemmel, benne az „Ellenőrizendő: technikák” cetli) · **Mit kér:** „Mit visz haza a gyerek a 10 alkalomból? - ezt a részt töröljük egy az egyben!” (E6) · **Teendő:** a H2, az eyebrow és a teljes `gain-grid` törlendő, a cetlivel együtt. A „Reális elvárás” doboz marad, új szöveggel (5. tétel). · **Bizonytalan:** cím nélkül maradó szakasz. Javaslat: a `realistic` doboz kerüljön az előző szakasz végére, vagy kapjon saját rövid címet.

5. **Hol:** ugyanebben a szakaszban a `realistic` doboz: „Reális elvárás: a szorongás nem tűnik el egyik napról a másikra. A tíz alkalom alatt a gyerekek apránként oldódnak…” · **Mit kér:** „A reális elvárást átírni így:”, szó szerint: „a szorongás nem tűnik el egyik napról a másikra, ez nem is lehet cél. A szorongás természetes emberi érzés, mely mindannyiunk életének része. Ha azonban állandósul, válhat betegséggé, ellenségessé a világ, önértékelési problémákat szülve. A tíz alkalom alatt a gyerekek apránként oldódnak, és sok olyan pozitív, korrekciós élményt gyűjtenek, amelyekre később is támaszkodhatnak.” · **Teendő:** a doboz szövegének cseréje: „**Reális elvárás:** a szorongás nem tűnik el egyik napról a másikra, és ez nem is lehet cél. …” · **Bizonytalan:** a „válhat betegséggé, ellenségessé a világ” mondat nyelvtanilag döccen („…ellenségessé válhat a világ…” lenne gördülékenyebb). Szó szerint tartsuk, vagy minimálisan simítsunk, Benedek döntése.

6. **Hol:** „Képekben / Egy kis ízelítő” (`mini-gallery`, 4 fotóhely: közös erdő, zenélünk, búcsúzó kör, alkotás) · **Mit kér:** „Egy kis ízelítő: képek csatolmányban - NEM LÁTSZÓDHAT A GYEREKEK ARCA” (E6) · **Teendő:** a `MOZAIK1.jpg` … `MOZAIK6.jpg` képek kerülnek a fotóhelyekre (6 kép, 4 hely, a lista bővíthető). Mindegyiken ellenőrizni kell, hogy nem látszik-e gyerekarc. Ha látszik, vágni vagy kihagyni.

7. **Hol:** GYIK „Mi a különbség a MOZAIK és a Merész Macska között?” (`#gyik-kulonbseg`) és a JSON-LD-ben ugyanez · **Mit kér:** „Ezt a részt átírni így:”, szó szerint: „A MOZAIK 6-10 éves gyerekeknek szól, sokféle módszerrel, fókuszban a korosztály leggyakrabban előforduló szorongásai: a teljesítmény, ill. a szeparációs szorongások. A Merész Macska 10 éves kortól ajánlott, kognitív folyamat.” (E6) · **Teendő:** a válasz cseréje, a „Ha a gyermek 10 és 12 év között van…” mondat kimarad. Javasolt simítás: „…a teljesítményhez kötődő és a szeparációs szorongások.” · **Bizonytalan:** az életkort lásd Általános 2.

8. **Hol:** GYIK „Elég a tíz alkalom?” (`#gyik-eleg`) és a JSON-LD-ben ugyanez · **Mit kér:** szó szerint: „A program lehetőséget ad egyszeri ismétlésre, amennyiben úgy ítélem meg, hogy a gyermeknek erre szüksége lehet, javasolni fogom.” (E6) · **Teendő:** a válasz cseréje. Javasolt tagolás: „A program lehetőséget ad egyszeri ismétlésre. Ha úgy ítélem meg, hogy a gyermeknek erre szüksége lehet, javasolni fogom.” · **Bizonytalan:** a mostani mondat („javaslatot teszünk a folytatásra, például egyéni foglalkozásra vagy szülőkonzultációra”) teljesen eltűnjön-e. Margaréta „átírni így” jelleggel küldte, tehát igen.

9. **Hol:** „Mi történik a MOZAIK foglalkozásokon?”, a `fine-print` „A MOZAIK kidolgozott, akkreditált szorongásoldó program kisiskolásoknak.” + cetli „Ellenőrizendő: akkreditáció, képzés” · **Mit kér:** „!!!+ valahol megjeleníteni fontos: A program kidolgozója és felelőse: Fábiánné Harkácsi Judit klinikai szakpszichológus, pszichoterapeuta kiképző integratív hipnoterapeuta kiképző művészetterapeuta” (E6) · **Teendő:** jól látható helyen kell megjeleníteni, pl. a `fine-print` helyén vagy egy külön kis dobozban: „A program kidolgozója és felelőse: Fábiánné Harkácsi Judit, klinikai szakpszichológus, pszichoterapeuta, kiképző integratív hipnoterapeuta, kiképző művészetterapeuta.” · **Bizonytalan:** (a) „Valahol”: a pontos hely nincs megadva. (b) Az „akkreditált” szót Margaréta nem erősítette meg, ezért amíg nem erősíti meg, inkább kimaradjon. (c) A cetli másik fele (Margaréta elvégezte-e a képzést) nyitott.

10. **Hol:** „Ez is érdekelheti”, Merész Macska kártya: meta „12 éves kortól”, szöveg „Ha a gyermek már elmúlt 12 éves.” · **Teendő:** 10 évre igazítani, lásd Általános 2.

11. **Hol:** nincs megjelölve, valószínűleg a „Program kidolgozója” blokk után vagy a Merész Macska oldalon · **Mit kér:** **[csak e-mail, E6 vége, a PDF-ben nincs]**, szó szerint, félbe szakadva: „A program bizonyítottan hatékony viselkedésterápiás elemeket (pl. expozíció, relaxálás, szerepjáték) foglal magába, és foglalkozik a páciensek szorongásában szerepet játszó kognitív információfeldolgozással. A program célja röviden az, hogy a gyerekek és a fiatal serdülők felismerjék a szorongás jeleit, és ilyen esetekben kezdjék el alkalmazni a tanult szorongáskezelő stratégiákat. A szorongás kialakulásában szerepet játszó kognitív folyamatok felismerése, a szorongás csökkentésére alkalmas kognitív stratégiák tanítása, a relaxálás és a különböző gyakorlato” · **Teendő:** egyelőre ne kerüljön be. · **Bizonytalan:** a szöveg a „gyakorlato” szónál megszakad. Tartalma (expozíció, kognitív stratégiák, „serdülők”) inkább a Merész Macskára (Coping Cat) illik, mint a MOZAIK-ra. Lásd „Nem érthető” 3.

---

## Merész Macska (`src/build/pages/program-meresz-macska.html`)

1. **Hol:** hero H1 („Merész Macska: szorongásoldó program 12 éves kortól”), head `title` és `description`, badge „12+ / éves kortól”, gyors tény „Korosztály: 12 éves kortól” · **Mit kér:** „MERÉSZ MACSKA:A / The Coping Cat / szorongásoldó program 10 éves kortól - egyénileg … 10 éves kortól” (E8) · **Teendő:** a H1 második sora „szorongásoldó program 10 éves kortól”, a badge „10+”, a tény „Korosztály: 10 éves kortól”, a title/description is igazítandó. Az „The Coping Cat” név jelenjen meg, pl. a H1 alatt vagy a motto-sor helyén: „(The Coping Cat)”. · **Bizonytalan:** az életkort lásd Általános 2. A „MERÉSZ MACSKA:A” végén az „A” valószínűleg elütés.

2. **Hol:** hero gyors tények + cetli „Adat kell: felső korhatár, egyéni vagy csoportos, hány alkalom és milyen hosszú, melyik nap” · **Mit kér:** „egyénileg” (E8), illetve „A Merész Macska kognitív viselkedésterápiás alapokon nyugvó, egyéni foglalkozás” · **Teendő:** új tény: „Forma: **egyéni** foglalkozás”. A cetliből az „egyéni vagy csoportos” rész törlendő. A felső korhatár, az alkalmak száma, a hossz és a nap nyitott marad.

3. **Hol:** hero lead („Nagyobb gyerekeknek és kamaszoknak, akiket a félelmeik visszatartanak…”) és a hero fotóhely („Fotó: 12+ éves gyerekek csoportfoglalkozáson, beszélgetés közben…”) · **Mit kér:** egyéni foglalkozás, és „Nem fotózunk ezeken a foglalkozásokon, nem lenne etikus!!!!” (E8) · **Teendő:** a fotóhely felirata téves (csoport, gyerekek). Gyerekfotó helyett illusztráció kell (pl. a meglévő macska-ikon, vagy az E8-ban küldött rajz, lásd Fotók). A lead „kamaszoknak” szava a 10 éves alsó határral is rendben van. · **Bizonytalan:** a lead átírását Margaréta nem kérte, csak a forma és az életkor változik.

4. **Hol:** „Mit tanulnak a Merész Macska programban?” (`#mit-cim`), a bekezdések és az „Amivel dolgozunk” `toolkit` · **Mit kér:** szó szerint (E8): „Megtanuljuk felismerni a szorongás testi jeleit, érzékelni azok erősségét, a szorongást megelőző tipikus gondolatokat, kognitív folyamatokat, az indokolatlan félelmeket - és használni a tanult és begyakorolt szorongáscsökkentő módszereket. Relaxálás, sokféle szerepjáték, a szorongást keltő helyzetekhez való fokozatos hozzászokás, az ilyen helyzetekről való gondolkodás átalakítása, szorongás-napló írása, stb.” · **Teendő:** ez a bekezdés kerüljön a „Mit tanulnak” szakasz elejére vagy a második bekezdés helyére. A „stb.” helyett jobb egy lezárt mondat. A `toolkit` négy eleme (Ellazulás, Szerepjáték, Lépésenkénti szembenézés, Szorongásnapló) összhangban van vele, maradhat. A Coping Cat cetliből („Ellenőrizendő: Coping Cat, képzés”) a Coping Cat rész megerősített (Margaréta „The Coping Cat”-et írt), a képzés kérdése nyitott. · **Bizonytalan:** a pontos hely nincs megadva. Lehet, hogy a hero leadbe szánta.

5. **Hol:** „Mit visz magával a fiatal?” (`#eredmeny-cim`, eyebrow „Amit magával visz”, `gain-grid` 5 elemmel) · **Mit kér:** „Mit visz magával a fiatal? - ez a rész törlendő. A reális elvárás marad!!!” (E8) · **Teendő:** a H2, az eyebrow és a `gain-grid` törlendő. A `realistic` doboz („Reális elvárás: a félelem nem tűnik el teljesen, és nem is ez a cél. Az a cél, hogy a félelem ne döntsön helyette.”) változatlanul marad. A cím nélkül maradó dobozt el kell helyezni (pl. a „Mit tanulnak” szakasz végére).

6. **Hol:** „A folyamat / Így halad a program” (`#menet-cim`, `stairs-wrap`, cetli „Margarétától kérdezendő: hogyan épül fel a program?”) · **Mit kér:** „A folyamat - Így halad a program - ezt is lehet törölni!” (E8) · **Teendő:** a teljes szakasz törlendő, a cetlivel együtt (a `hianyzo-adatok.md` „Így halad a program” tétele így megszűnik).

7. **Hol:** „Képekben / Egy kis ízelítő” (`mini-gallery mini-gallery--3`, 3 fotóhely) · **Mit kér:** „Képekben - ízelítő - törlendő! Nem fotózunk ezeken a foglalkozásokon, nem lenne etikus!!!!” (E8) · **Teendő:** a teljes galéria-szakasz törlendő. A körülötte lévő `divider` elemeket is rendbe kell tenni, hogy a hullám-elválasztók színei illeszkedjenek.

8. **Hol:** GYIK „Miben más, mint a MOZAIK?” (`#gyik-mozaik`) és a JSON-LD-ben ugyanez · **Mit kér:** „Az alábbi részt átírni így:”, szó szerint: „A MOZAIK a kisiskolás korosztálynak szóló, csoportos, szorongásoldó foglalkozás. A Merész Macska kognitív viselkedésterápiás alapokon nyugvó, egyéni foglalkozás, ahová 10 éves kortól várom a hangulatilag alul működő gyerekeket.” (E8) · **Teendő:** a válasz cseréje. A „MOZAIK” szó maradjon link (`program-mozaik.html`), az e-mailben is linkként szerepel (egy előnézeti URL-re mutatott, azt nem kell átvenni).

9. **Hol:** GYIK „A szülőnek is részt kell vennie?” (`#gyik-szulo`, most csak cetli: „Margarétától kérdezendő: van-e szülői alkalom a programban?”) · **Mit kér:** „A szülőkkel a folyamat részeként külön találkozom.” (E8) · **Teendő:** a cetli helyére ez a válasz kerül, a JSON-LD-be is bekerül (ha a kérdés eddig kimaradt belőle, most fel kell venni).

10. **Hol:** a „kinek-after” bekezdés („Tíz-tizenkét éves kor körül a félelmek gyakran megváltoznak…”) · **Teendő:** nincs kérés. A 10 éves alsó határral is összhangban van, maradhat.

---

## Kutyás foglalkozások Zafírral (`src/build/pages/program-kutyas-foglalkozasok.html`)

Az E4 címe „folyt. köv. ISKOLAELŐKÉSZÍTŐ - egész alul már:”. Az iskolaelőkészítő oldal alján az „Ez is érdekelheti” első kártyája a kutyás program, onnan kattintott át.

1. **Hol:** hero gyors tény „Alkalom hossza és létszám · Adat kell: hossz, létszám” · **Mit kér:** „Alkalmanként 50 perces foglalkozások, max. 10 fővel” (E4) · **Teendő:** a tény: „Alkalmanként **50 perc**, legfeljebb **10 gyerek**”. A cetli törlendő. A CTA-sáv „kis létszámúak” szava így is igaz.

2. **Hol:** „Kinek ajánljuk?” szakasz, H2 „Ha a gyermekük valamelyikben most egy kis bátorítást kérne” · **Mit kér:** „Kinek ajánljuk? Gyermekére ismer? Jól jönne egy kis bátorítás!” (E4) · **Teendő:** az eyebrow „Kinek ajánljuk?” marad, a H2 legyen: „Gyermekére ismer? Jól jönne egy kis bátorítás!” · **Bizonytalan:** lehet, hogy csak leírta, amit látott, és a „Gyermekére ismer?” a lista fölé szánt kérdés. Az új H2 a legvalószínűbb értelmezés.

3. **Hol:** „A foglalkozásokon”, H2 „Mit csinálnak a gyerekek Zafírral?” és a 3 bekezdés („A foglalkozások csoportban zajlanak…”, „A kutya elfogadó jelenléte hidat képez…”, „Az alkalmakon bábozunk, mesélünk…”) · **Mit kér:** H2: „Hogyan kapcsolódnak a gyerekek Zafírhoz?”. Szövege szó szerint (E4): „A foglalkozások a szociális és kommunikációs képességterületek megsegítésére fókuszálnak, tanuljuk az érzéseinket, azok felismerését saját magunkon és társainkon egyaránt. / Zafír jelenléte biztonságot ad, nem kér számon, nem emleget fel semmit, feltétel nélkül elfogad és szeret, ez oldja a feszültséget, örömtelivé teszi a tanulást. / Ez az elfogadó jelenlét hidat képez a zajos, ingergazdag külvilág és a gyermek belső világa között. A gyermek fokozatosan, fenyegetettség nélkül találkozik az új helyzetekkel, a szorongása oldódik, és bátrabban kapcsolódik a többiekhez. / Az alkalmakon bábozunk, beszélgetünk és mesélünk, közösen zenélünk és játszunk, Zafírral együtt oldunk meg feladatokat. Tanuljuk a türelmet, a késleltetést.” · **Teendő:** a H2 cseréje, a 3 bekezdés helyére az ő 4 bekezdése. · **Bizonytalan:** az ő változatából kimarad a mostani „Egy-egy témát, például a testvérekhez vagy a barátokhoz fűződő érzéseket, többféle oldalról is körbejárunk. Az óvodások különösen szeretik a bábozást.” Teljes cserének értelmezem, tehát ezek törlődnek.

4. **Hol:** Zafír-kártya (`dog-card`), sor „Gazdája: a Csiga-Biga Mozgás- és Képességfejlesztő Alapítvány, ahol hivatásos terápiás kutyaként dolgozik” és sor „Felvezetője: Ellenőrizendő: név, közölhető?” · **Mit kér:** „Zafír gazdája, felvezetője: Halász-Szántói Emese”, illetve „Zafír a Csiga-Biga Mozgás- és Képességfejlesztő Alapítvány, ahol hivatásos terápiás kutyája” (E4) · **Teendő:** egy sor „Gazdája, felvezetője: Halász-Szántói Emese” (a felvezető-cetli törlendő). Külön sor, pl. „Hol dolgozik: a Csiga-Biga Mozgás- és Képességfejlesztő Alapítvány hivatásos terápiás kutyája”. · **Bizonytalan:** a második mondata hiányos („Alapítvány, ahol hivatásos terápiás kutyája”). Az értelmezésem: „a Csiga-Biga … Alapítvány hivatásos terápiás kutyája”. A Rólunk oldalon is így írja.

5. **Hol:** Zafír-kártya, sor „Kedvenc játéka: Adat kell: kedvenc játék” · **Mit kér:** „Kedvenc játéka: Csillag, a testvére” (E4) · **Teendő:** „Kedvenc játéka: Csillag, a testvére”, a cetli törlendő.

6. **Hol:** Zafír-kártya, sor „Amit a gyerekek szeretnek benne: Adat kell: egy kedves mondat” · **Mit kér:** „Amit a gyerekek szeretnek benne: puha bundája, kedvessége” (E4) · **Teendő:** „puha bundája, kedvessége”, a cetli törlendő.

7. **Hol:** „Amit hazavisz / Miben fejlődnek a gyerekek?”, a `realistic` doboz: „Ugyanezek a készségek kellenek az iskolakezdéshez is, ezért az óvodás csoport az iskolaérettséget is támogatja.” · **Mit kér:** „Miben fejlődnek a gyerekek? - a végénél a mondatot így: A fenti készségek támogatják az érzelmi intelligenciát, az érzelemszabályozást, ill. a boldogabb iskolás éveket.” (E4) · **Teendő:** a doboz szövege: „A fenti készségek támogatják az érzelmi intelligenciát, az érzelemszabályozást, illetve a boldogabb iskolás éveket.”

8. **Hol:** „Egy délután Zafírral / Hogyan telik egy alkalom?” (5 lépés: Köszöntjük Zafírt / A nap témája / Közös feladat Zafírral / Zene és mozgás / Búcsúzás, cetli „Ellenőrizendő: így épül fel?”) · **Mit kér:** szó szerint (E5): „1. a meglévő + a mindannyiunkat védő 3 csoportszabály átismétlése 2. Érzéseink - ki mivel érkezett a mai alkalomra? A 6 alap érzelem tanulása játékosan Zafír bevonásával. 3. Közös feladat, játékok Zafírral. 4.Mese, zene, mozgás. 5. Búcsúzás, szabálytartás-jutalmazás, motiváció, visszajelzések.” · **Teendő:** az 5 lépés cseréje. Javasolt címek és szövegek: (1) „Szabályaink”: „a mindannyiunkat védő 3 csoportszabály átismétlése”; (2) „Érzéseink”: „Ki mivel érkezett a mai alkalomra? A hat alapérzelmet játékosan, Zafír bevonásával tanuljuk.”; (3) „Közös feladat, játékok Zafírral”; (4) „Mese, zene, mozgás”; (5) „Búcsúzás”: „szabálytartás és jutalmazás, motiváció, visszajelzések”. A cetli törlendő. · **Bizonytalan:** az 1. pont eleje („a meglévő +”) homályos. Valószínűleg a mostani első lépés (köszöntjük Zafírt) marad, és ehhez jön hozzá a 3 csoportszabály ismétlése. Ezt az értelmezést jelezni kell.

9. **Hol:** a `note-row`: „A tíz alkalomról: a csoport zárt, vagyis a tíz alkalmon végig ugyanazok a gyerekek vannak együtt. Így van idő összeszokni, bízni egymásban és Zafírban.” · **Mit kér:** szó szerint (E5): „A tíz alkalomról: a csoport zárt, összetétele állandó, biztonságos kereteket nyújtó, ami elengedhetetlenül fontos a szorongásokkal élő gyermekek megsegítése céljából. Van idő és lehetőség a bizalom építéséhez: Zafírban, egymásban, a csoportban.” · **Teendő:** a doboz szövegének cseréje erre.

10. **Hol:** „Képekben / Egy kis ízelítő” (`mini-gallery--square`: Zafír kivágott képe + 3 fotóhely: bábozás, szülinap, simogatás) · **Mit kér:** „képek csatolva” (E5, 4 kép) · **Teendő:** az E5 képei a 3 fotóhelyre, szükség esetén a lista bővül. Arcok ellenőrzése.

---

## Barátságtábor (`src/build/pages/program-baratsagtabor.html`)

1. **Hol:** hero lead és „Mi történik a Barátságtáborban?” · **Mit kér:** E0 („Általános rész”), szó szerint: „Barátságtábor - csodálatos környezetben, az Öreg-tó partján. Nevéből adódóan a barátkozás, társas kapcsolatok, élmények gyűjtésére és az asszertivitás megtapasztalására és tanulására épül. Törekszünk a hatékony és erőszakmentes kommunikáció átadására és tanítására, az elfogadásra immár 10 éve. A tábor tematikus napokból tevődik össze, fontos számunkra az állatok és környezetünk tisztelete, a mesék világa, a biztonságunk megőrzése, a közös zenélés, alkotás megtapasztalása, a csapatjátékok -ill. a mezítlábas unatkozás-szabad játék élményének biztosítása is.” · **Teendő:** nincs új teendő. A tartalom már szerepel az oldalon (asszertivitás, erőszakmentes kommunikáció, tematikus napok, mezítlábas unatkozás, „Tíz nyár óta”). Ha valami hiányzik, az az „állatok és környezetünk tisztelete” és „a biztonságunk megőrzése” témája, ezek a „Minden napnak saját témája van” blokkba illeszthetők. · **Bizonytalan:** az „Általános rész” inkább háttéranyagnak tűnik, nem javítási kérésnek.

2. **Hol:** „Korábbi nyarak emlékei” környéke, a mondat „A tábort Margaréta és Emese közösen szervezik.” + cetli „Ellenőrizendő: Emese teljes neve, szerepe, közölhető-e” · **Mit kér:** a Rólunk oldalra írta: „Villám Emese - a Barátságtábor segítője, képzésben lévő pszichológus, művészetterapeuta” (E9) · **Teendő:** a mondat igazítása, pl. „A táborban Villám Emese, képzésben lévő pszichológus és művészetterapeuta segít.” A cetli törlendő. · **Bizonytalan:** Margaréta „segítő”-t írt, nem „társszervező”-t, ezért a „közösen szervezik” túlzás lehet.

3. **Hol:** „Korábbi nyarak emlékei”, cetli „Ellenőrizendő: Közölhetők-e, és a vendégek nevei kiírhatók-e (Füredi-Balogh Anita, Kontra Viktor)” · **Mit kér:** a Rólunk oldalra: „Füredi-Balogh Anita - a Barátságtáborokban rendszeresen tart meseterápiás foglalkozásokat” (E9) · **Teendő:** Anita neve és szerepe megerősített. Kontra Viktorról nem írt, ezért a cetli Kontra Viktorra szűkítve marad.

---

## Szülőkonzultáció (`src/build/pages/program-szulokonzultacio.html`)

1. **Hol:** „Témák, amelyekben segítünk” (`#mit-cim`, 6 téma) · **Mit kér:** E0: „SZülőkonzultációk - tanulási nehézség, zavar esetén - gyógypedagógiai tanácsadás - viselkedésrendezés - adhd - hogyan kezeld? Módszertani útmutató szülőknek. - nevelési tanácsadás - szorongások” · **Teendő:** nincs, a hat téma már pontosan ez (ellenőrizve). · **Bizonytalan:** az E0-ban a lista második sora üres („- ”). Lehet, hogy egy hetedik témát akart írni, lásd „Nem érthető” 9.

2. **Hol:** a Merész Macska 2 előfordulása az oldalon (12 éves kor) · **Teendő:** lásd Általános 2.

---

## Galéria (`src/build/pages/galeria.html`)

1. **Hol:** lead és cetli „Adat kell: Vannak-e fotózási engedélyek? Ha nincs, csak kezek, hátak, alkotások és Zafír szerepeljen.” · **Mit kér:** „NEM LÁTSZÓDHAT A GYEREKEK ARCA” (E6, a MOZAIK-képeknél) · **Teendő:** a válasz alapján a galériában csak olyan kép legyen, amelyen gyerekarc nem látszik. A cetli részben megválaszolt: az engedélyekről nem írt, az arcokról igen. A lead mondata („A képeken szereplő gyerekeket a szüleik engedélyével mutatjuk.”) helyett jobb a valós gyakorlat: „A gyerekek arcát nem mutatjuk.” · **Bizonytalan:** csak a MOZAIK-képeknél mondta ki, de általános szabálynak tűnik.

2. **Hol:** üveglapra festett erdő fotóhelye · **Teendő:** az `ERDŐ.jpg` ide is mehet (lásd MOZAIK 1.).

---

## Kapcsolat, Impresszum, Adatkezelési tájékoztató, fejléc, lábléc, CTA-sáv

Ezekre a levelekben nincs kérés (`kapcsolat.html`, `impresszum.html`, `adatkezelesi-tajekoztato.html`, `partials/header.html`, `partials/footer.html`). A `partials/cta-band.html`-hez lásd Általános 5. (bizonytalan hely).

---

## Fotók

**Google Drive link a szálban nincs.** A sima szöveges és a HTML-törzsben sem (a `drive.google.com` keresés üres, és a feladó semelyik levelében nincs Drive-csatolás). Minden kép Gmail-csatolmány. Letöltés: `download_gmail_attachment` (üzenet-id + fájlnév). Az attachmentId hívásonként változik, ezért nincs itt. Négy képet megnéztem (lent jelölve).

| Drive link | Fájlnév | Oldal / szekció | Megjegyzés |
|---|---|---|---|
| nincs (csatolmány) | `481080935_1545707093028933_6583310101018572938_n (1).jpg` | Egyéni fejlesztés: hero vagy „az eszköztárunk” polaroid | E1 (`1a103873c9745e04`), „Fotó csatolva.” Az E0 egyik képének másolata. |
| nincs (csatolmány) | `483621392_1545706903028952_3881187745259249544_n (1).jpg`, `482120005_1545707133028929_5371441926108711162_n (1).jpg` | Iskolaelőkészítő: „Mit csinálunk” polaroid (esetleg hero) | E2 (`1a10397a7dbfdf27`), „Fotó: csatolva”. Mindkettő az E0 egy képének másolata. |
| nincs (csatolmány) | `482077104_1545706786362297_7830495059953781902_n.jpg`, `483621392_…_n (1).jpg`, `8b0d2ecd-90b0-470d-aa35-6283b24dac1c.jpg`, `3e09a3a2-b25a-4934-8fbe-1dd27d8e87bb.jpg`, `47969461-9e51-47e8-a9c7-e7786193deac.jpg` | Iskolaelőkészítő: „Képekben / Egy kis ízelítő” | E3 (`1a103bbf3af4931c`), „Képekben”. 5 kép, 4 fotóhely. |
| nincs (csatolmány) | `757236798_1963422701257368_5116807668242504022_n.jpg`, `7bd35b02-4a02-4ea6-9042-8080d6e33439 (1).jpg`, `0c801bfc-44d2-40c1-8550-9f2cbba1afeb (1).jpg`, `652493063_1846596459606660_4089683396786015380_n.jpg` | Kutyás foglalkozások: „Képekben / Egy kis ízelítő” | E5 (`1a103ed707eab0e6`), „képek csatolva”. Kettő az E0 egy képének másolata. |
| nincs (csatolmány) | `ERDŐ.jpg` | MOZAIK: „Egy valódi alkalomból” polaroid (üveglapra festett erdő); a Főoldal és a Galéria azonos fotóhelye is | E6 (`1a106a72d82fb81d`), „az üveg-képet”. **Megnézve:** üveglapra festett színes formák aranykontúrral, két gyerekkéz, arc nem látszik. |
| nincs (csatolmány) | `MOZAIK1.jpg`, `MOZAIK 2.jpg`, `MOZAIK3.jpg`, `MOZAIK4.jpg`, `MOZAIK5.jpg`, `MOZAIK6.jpg` | MOZAIK: „Képekben / Egy kis ízelítő” | E6, „NEM LÁTSZÓDHAT A GYEREKEK ARCA”: arcokat ellenőrizni, szükség esetén vágni. |
| nincs (csatolmány) | `4f0600f8-df2d-44f8-8f24-9d20aafc208c.jpg` | Merész Macska: illusztráció (pl. a hero csoportfotó-helye helyett) | E8 (`1a1083ffe2b57245`), szöveges utalás nélkül. **Megnézve:** fekete-fehér tusrajz, két macska gondolatbuborékkal (egy kutya és egy egér), 90°-kal elforgatva fényképezve, valószínűleg könyvből vagy munkafüzetből. **Szerzői jog tisztázandó**, mielőtt kikerül. |
| nincs (csatolmány) | `710280881_26960892633538251_608298576195572924_n.jpg` | Rólunk: Margaréta portréja (`collage--rich` első polaroid, csapatkártya); esetleg a Főoldal „Ki vár a műhelyben?” portréja | E9 (`1a108992bab9b5a8`), utalás nélkül. **Megnézve:** mosolygó, szőke nő közeli portréja téglafal előtt. Valószínűleg Margaréta, ezt megerősíttetni. |
| nincs (csatolmány) | `473386509_2125648674529982_6118100752233312296_n.jpg` | Rólunk: „Fotó: közös festés anyák napján” (vagy az idővonal anyák napi eleme) | E9, utalás nélkül. **Megnézve:** festmény, két elefánt sziluettje naplementében, ecsetekkel. Valószínűleg az élményfestés mintaképe. Ha internetes mintakép, a szerzői jog tisztázandó. |
| nincs (csatolmány) | `3644bf9b-dceb-4304-8ba9-e05f4c2c89fe.jpg`, `ae96dc40-33f0-4264-b28d-0eda582c2c80.jpg`, `4bfac451-601b-40e2-afe9-f53de0f07ecb.jpg`, `ea7631d7-002c-4607-a121-11f9886cf7dd.jpg`, `483621392_1545706903028952_3881187745259249544_n.jpg`, `481080935_1545707093028933_6583310101018572938_n.jpg`, `481785503_1545707153028927_4724676685826316876_n.jpg`, `481081718_1545706873028955_2103570201326250432_n.jpg`, `484580843_1554220882177554_4517167985905896218_n.jpg`, `482120005_1545707133028929_5371441926108711162_n.jpg`, `fe979469-aea8-4d6d-a678-90c948db1dc7.jpg`, `9e20122f-e02e-4a47-9644-eef8d26905e0.jpg`, `62cee3b1-61ba-4c67-bcf7-46c482328041.jpg`, `829543465_28367892396212623_9111859306982396375_n.jpg`, `5ae337b0-c33e-49e1-9b99-5d0b5c1cb388.jpg`, `982922c1-8cb6-40e9-a418-8ac2fd137368.jpg`, `19e37995-363a-4e7e-abf6-110eda008d14.jpg`, `c49b03f5-9385-47cb-8baf-7c0615b3920b.jpg`, `48d8a184-ca8d-4082-9773-057aa4079f41.jpg`, `66aedbfa-8de9-4817-b10a-da7dc3afd095.jpg`, `a8f00ddf-1374-442c-b9fe-e6d4821f058a.jpg`, `0c801bfc-44d2-40c1-8550-9f2cbba1afeb.jpg`, `60081325-ddfb-4791-a3cd-39600dbb134a.jpg`, `7bd35b02-4a02-4ea6-9042-8080d6e33439.jpg`, `19a3ead3-feab-4664-8fb8-aaf2ff0ed3df.jpg`, `1946a1b4-bdc7-4bf4-8159-c92fc5c65677.jpg`, `8fd5e573-105d-436d-8711-35cc63cbb46e.jpg` | nincs megadva, általános képanyag (Galéria-jelölt) | E0 (`1a0fe36c4f6fa900`), 27 kép, a szövegben nincs rájuk utalás. Ezek közül hármat később konkrét oldalhoz küldött újra: 481080935 (Egyéni fejlesztés), 483621392 és 482120005 (Iskolaelőkészítő), 7bd35b02 és 0c801bfc (Kutyás). Nem néztem meg őket. Felhasználás előtt arcellenőrzés kell. |

---

## Megválaszolt kérdések

Margaréta válaszai, amelyek a `docs/hianyzo-adatok.md` cetlijeit kiváltják (tény → melyik cetli). A cetli a következő buildnél magától eltűnik a listáról, ha a jelölőt valódi szövegre cseréljük.

| Tény (forrás) | Kiváltott cetli (oldal, a cetli kérdése) |
|---|---|
| A Csodabogár 2016-ban alakult (E7, E9) | Rólunk, „Így lett a Csodabogár”: „Adat kell: A műhely nyitásának éve” |
| Az első nyári tábor 2017-ben volt (E9) | Rólunk: „Ellenőrizendő: 2016 vagy 2017? Ha 2026 a tizedik nyár, akkor 2017.” |
| Az első MOZAIK-csoport 2025-ben indult (E9) | Rólunk: „Adat kell: Az első MOZAIK csoport éve” |
| Az állatasszisztált foglalkozások 2021-től indultak, „de. Simonnal” (E9) | Rólunk: „Adat kell: Mikor indultak a kutyás foglalkozások Zafírral”. **Részben:** az év megvan, de nem Zafírral indult, a szöveget is át kell írni. |
| Anyák napi páros élményfestés: 2022-2024 (E9) | Rólunk: „Adat kell: Mióta van anyák napi páros élményfestés” |
| Gyógypedagógus, tanulásban akadályozottak szakirány, Nyugat-magyarországi Egyetem Apáczai Csere János Kar, Győr, 2013-2016 (E7) | Rólunk, „Végzettség és képzések”: „Adat kell: Szakirány, intézmény, év” (Gyógypedagógus); Főoldal: „Adat kell: Szakirány, pl. tanulásban akadályozottak / logopédia” |
| Okleveles iskolapszichológus és okleveles magyar tanár, Konstantin Filozófus Egyetem, Humán Kar, Nyitra, 1992-1997 (E7) | Rólunk: „Adat kell: Egyetem, év” (Pszichológus); Főoldal: „Adat kell: Diploma, egyetem, év”. A főoldali végzettséglistáról lásd Főoldal 3. |
| Margaréta saját, első személyű bemutatkozása (E9) | Rólunk: „Adat kell: Személyes rész Margarétától, 3-4 mondat, egyes szám első személyben…” |
| „A Csodabogár fejlesztő műhely 2016-ban alakult, mára megyei szinten nyújt segítséget…” (E9) | Rólunk: „Adat kell: 2-3 mondat Margarétától arról, hogyan indult a műhely, és honnan jött a Csodabogár név.” **Részben:** a név eredete hiányzik. |
| Margaréta: „egyéni foglalkozások, ill. a csoportfoglalkozások szakmai vezetője” (E9) | Főoldal: „Ellenőrizendő: Valóban ő tartja a legtöbb foglalkozást, vagy kollégák is?” **Részben:** a megfogalmazás a szakmai vezetést mondja ki. |
| Csapat: Margaréta, Zafír, Halász-Szántói Emese, Villám Emese, Füredi-Balogh Anita marad; Kati és Klára törlendő (E9) | Rólunk: „Adat kell: Kik a jelenlegi, közölhető munkatársak?” **Részben:** a szakasz koncepciója nyitott, lásd Rólunk 6. |
| Halász-Szántói Emese: Zafír és Csillag gazdája, gyógypedagógiai asszisztens (E4, E9) | Rólunk: „Ellenőrizendő: A név pontos írása, és közölhető-e” és „Adat kell: 1 mondat róla, és hogy közölhető-e”; Kutyás, Zafír-kártya: „Ellenőrizendő: Halász-Szántói Emese? Név közölhető-e?” |
| A táborban segítő Emese = Villám Emese, nem azonos Zafír felvezetőjével (E9) | Rólunk: „Ellenőrizendő: Azonos-e Zafír felvezetőjével? Teljes név?”; Barátságtábor: „Ellenőrizendő: Emese teljes neve, szerepe, közölhető-e” |
| Kati törlendő (E9) | Rólunk: „Adat kell: Név. Egy 2022-es szülői vélemény Katit említi logopédusként. Ma is a csapat tagja?” (a kártya megszűnik) |
| Klára törlendő (E9) | Rólunk: „Ellenőrizendő: Közölhető-e a neve, teljes név” (a kártya megszűnik) |
| Füredi-Balogh Anita a Barátságtáborokban rendszeresen tart meseterápiás foglalkozásokat (E9) | Rólunk: „Ellenőrizendő: Név, szerep, közölhető-e”; Barátságtábor: a vendégnevek cetlije Anitára nézve |
| Kutyás foglalkozás: alkalmanként 50 perc, legfeljebb 10 fő (E4) | Kutyás: „Adat kell: Alkalom hossza és a csoport létszáma” |
| Zafír kedvenc játéka: Csillag, a testvére (E4) | Kutyás: „Adat kell: Zafír kedvenc játéka” |
| Amit a gyerekek szeretnek Zafírban: puha bundája, kedvessége (E4) | Kutyás: „Adat kell: Egy kedves mondat Margarétától…” |
| A kutyás alkalom menete (5 pont, E5) | Kutyás: „Ellenőrizendő: Így épül-e fel egy alkalom?” |
| Iskolaelőkészítő: 45 perces foglalkozások, a felmérés alapján meghatározott ideig (E2, E3) | Iskolaelőkészítő: „Adat kell: Alkalom hossza, heti gyakoriság, jellemzően hány hónapig tart” **(részben, a heti gyakoriság nincs meg)**; „Adat kell: Gyakoriság, hossz” (a hossz megvan) |
| Iskolaelőkészítő: játékos felmérés 3 alkalommal, 45 percben (E3) | Iskolaelőkészítő: „Adat kell: Hogyan zajlik a felmérés, mennyi ideig tart” |
| Iskolaelőkészítő: konzultáció igény szerint, a folyamat részeként vagy zárásaként (E3) | Iskolaelőkészítő: „Ellenőrizendő: Van-e félévi/év végi szülői visszajelzés” |
| MOZAIK 10 szimbóluma: virág, rét, víz, hegy, erdő, ház, barlang, álom, világunk, búcsú (E6) | MOZAIK: „Adat kell: A többi 7 szimbólum listája, sorrendben” és „Ellenőrizendő: Hányadik alkalom” (Rét: a 2.) |
| A 90 perc mozaikjai: bevezető gyakorlatok / mozgás, zene / relax / dramatikus játék / alkotás / mese (E6) | MOZAIK: „Ellenőrizendő: Így épül-e fel egy alkalom?” |
| A „Mit visz haza…” szakasz törlendő (E6) | MOZAIK: „Ellenőrizendő: Milyen technikákat tanulnak” (a blokkal együtt megszűnik) |
| A MOZAIK program kidolgozója és felelőse Fábiánné Harkácsi Judit (E6) | MOZAIK: „Ellenőrizendő: Azonos-e Harkácsi Judit akkreditált MOZAIK programjával, és Margaréta elvégezte-e a hozzá tartozó képzést?” **Részben:** a program azonos, a képzés és az „akkreditált” szó nyitott. |
| Merész Macska: egyéni, 10 éves kortól (E8) | Merész Macska: „Adat kell: Felső korhatár…, egyéni vagy kiscsoportos, hány alkalom…, mikor és melyik napon” **(részben, csak a forma)**; Programok: „Adat kell: Egyéni vagy csoportos, hány alkalom” **(részben)** |
| Merész Macska = The Coping Cat (E8) | Merész Macska: „Ellenőrizendő: A piackutatás szerint ez a Coping Cat adaptációja…” **(részben, a képzés nyitott)** |
| „A szülőkkel a folyamat részeként külön találkozom.” (E8) | Merész Macska: „Adat kell: Van-e szülői alkalom a programban?” |
| A „Így halad a program” szakasz törlendő (E8) | Merész Macska: „Adat kell: Margaréta hogyan építi fel a programot?” (a szakasszal együtt megszűnik) |
| Gyerekarc nem látszhat a képeken (E6) | Galéria: „Adat kell: Vannak-e fotózási engedélyek?” **(részben)** |

---

## Nem érthető / visszakérdezendő

1. **Merész Macska korhatára: 10 vagy 12 év?** Az E0-ban „12 éves kortól”, az E6-ban és az E8-ban háromszor „10 éves kortól”. A CLAUDE.md jelenleg 12-t rögzít. A későbbi a valószínűbb, de érdemes egy mondattal megerősíttetni, mert 6 fájlt és a CLAUDE.md-t érinti.
2. **„2021-től de. Simonnal elindulnak az állat asszisztált foglalkozások”**: ki vagy mi a „de. Simon”? (Elírt „dr. Simon”? Egy korábbi terápiás kutya?) Közölhető-e a neve? A mostani idővonal Zafírhoz köti a kezdést, ez így nem igaz.
3. **A MOZAIK-levél (E6) végén csak az e-mailben szereplő, félbe szakadt bekezdés** („A program bizonyítottan hatékony viselkedésterápiás elemeket (pl. expozíció, relaxálás, szerepjáték)… a relaxálás és a különböző gyakorlato”): melyik programhoz tartozik (a tartalma alapján inkább a Merész Macskához), hogyan folytatódik, és kell-e egyáltalán az oldalra?
4. **Klára / Art in Coaching:** a csapatból törlendő. Maradjon-e a „Partnereink” sávban („Art in Coaching”) és az idővonalon a neve az anyák napi élményfestésnél? A Főoldal „Lelkesedésből és tervezetten dolgozunk.” idézete is az artincoaching.hu-ról származik.
5. **„A csapat és barátaink”**: mindenki szerepeljen (a korábbi segítők is), vagy csak a jelenlegiek? Ha csak a jelenlegiek, a címnek és a bevezetőnek ezt jeleznie kell („EZ A RÉSZ ÁTGONDOLANDÓ”).
6. **Az E7 szövege** („Jelenlegi munkám igazi értékét…”, „EREDMÉNYEK”, „Felsőfokú végzettségeim”) melyik oldalra szól: a Rólunkra (ott az E9 felülírta) vagy a Főoldal „Ki vár a műhelyben?” szakaszára? Kell-e valahová a „Fő profilja a részképességzavarokkal élő gyermekek, az adhd-val élők fejlesztése…” mondat?
7. **Megnevezés:** az oldal mindenhol „pszichológus és gyógypedagógus”-t ír. A végzettsége „okleveles iskolapszichológus” (és magyar tanár, gyógypedagógus). Melyik megnevezést szeretné a címekben? Kerüljön-e a magyar tanári végzettség a listára? Az egyetem helyesen „Konstantin Filozófus Egyetem”, a város „Nitra” vagy „Nyitra” legyen?
8. **„Sztem itt a nevem mellé nem kellenek a végzettségek: + Píri Margaréta - Margó”**: kéri-e, hogy a hero-ban a neve mellett a „Margó” becenév is szerepeljen? Vonatkozik-e a Főoldal lejjebb lévő „Ki vár a műhelyben?” szakaszára is (a H2-ben „pszichológus és gyógypedagógus”, alatta végzettséglista)?
9. **Az „Általános rész” (E0) szerepe:** új oldalszövegnek szánta, vagy csak háttér-összefoglalónak (a tartalom nagy része már fent van)? Hová kerüljön a „Kedves Szülők! Nehézség, zavar, elakadás? TANÁCSTALANNAK ÉRZIK MAGUKAT?…” blokk? A szülőkonzultációs listában van egy üres második sor („- ”). Kimaradt egy téma?
10. **Eszközfelsorolás az egyéni fejlesztésnél:** Margaréta beküldte a „gyöngyfűzés, a befűzős kartonalma, a gumis tüskés labda vagy a rajzszeges parafatábla” mondatot. A CLAUDE.md viszont tiltja az aprólékos eszközfelsorolást. Maradjon-e?
11. **Iskolaelőkészítő lead:** a „türelmet” kétszer szerepel benne. Az értelmezés: „…a figyelmet, a kéz ügyességét, a beszédet, illetve a szociális készségek közül a türelmet és a kitartást…”. Így gondolta? Hetente hányszor van foglalkozás?
12. **Kutyás „Hogyan telik egy alkalom?” 1. pont:** „a meglévő + a mindannyiunkat védő 3 csoportszabály átismétlése”. A „meglévő” a mostani első lépés (Zafír köszöntése), amihez a szabályok jönnek? Vagy a „meglévő” szabályokra utal?
13. **Képek:** (a) az E0 27 képe melyik oldalra való (nincs hozzájuk szöveg)? (b) A `710280881_…` portré Margarétát ábrázolja-e, és mehet-e a Rólunk/Főoldal portréhelyére? (c) Az E8-ban küldött macskás tusrajz és az E9 elefántos festménye honnan származik (szerzői jog), és hová szánta őket? (d) A gyerekfotókhoz van-e szülői engedély, vagy általános szabály, hogy arc sosem látszhat?
14. **„holisztikus”:** Margaréta saját mondatában szerepel („a holisztikus szemlélet és az eredményesség érdekében”). A CLAUDE.md kerülendőnek tartja. Maradjon az ő szava, vagy az E7-es „a magas szintű szakmai munka érdekében” változat legyen?

---

## Végrehajtás állapota (2026-12-07, 5. munkamenet)

Az oldalcsoportos subagentek tételenkénti naplója (kész / részben / kihagyva + miért). A fotók állapota: `docs/fotok.md`.

### A csoport: Főoldal, Általános, partialok

- Ált. 1 (márkanév külön) → kész: a fájljaimban sehol nincs egybeírt alak (ellenőrizve).
- Ált. 2 (Merész Macska kor) → kész az index.html-ben: programkártya „10 éves kortól” + „egyéni” (E8). A partialokban nincs kor.
- Ált. 3 (gyerekarc nem látszhat) → kihagyva: fotócsere a fotós agenté. A főoldali hero fotó (gyerekek-kezek-csillag) arcokat mutat, ezt a fotós agentnek érdemes ellenőriznie.
- Ált. 4 (profil a hero leadbe) → kész (lásd Főoldal 4). Meta description nem változott (nem kötelező).
- Ált. 5 („Kedves Szülők! ... kételyeik eloszlatásában”) → kihagyva: nincs egyértelmű helye (a cta-band partial minden oldalon közös alapszöveg). Csak jelentve.
- Ált. 6 (Simon András mottó) → nincs teendő, megvan az index-ben és a footerben.
- Ált. 7 (FAQ JSON-LD) → nem érinti az indexet (a GYIK-válaszok nem változtak).


- 1, 2, 5, 6, 7, 9, 10 → nincs teendő, már így van (ellenőrizve).
- 3 (név végzettség nélkül + „Margó”) → kész: a hero leadben „Píri Margaréta&nbsp;- Margó&nbsp;- vezetésével” (nem törő szóközzel, hogy a kötőjel ne maradjon sor végén). Hero-ban nincs végzettség, nincs új cetli.
- 4 (hero lead az E6 szövegével) → kész, kiegészítve a „Tatán” és a név résszel; a „- diszlexia, diszgráfia prevenció és korrekció” zárójelbe került: „(a diszlexia és a diszgráfia prevenciója és korrekciója)”. Mobilon (390px) ellenőrizve.
- 8 (reassure kártya) → nincs teendő; a „nem rontott el semmit” szándékosan nem került be.
- 11 (Merész Macska kártya) → kész: „10 éves kortól”, „egyéni”.


- „Ellenőrizendő: ő tartja a legtöbbet?” → kiváltva: „Ő az egyéni foglalkozások és a csoportfoglalkozások szakmai vezetője is.” (E9)
- „Adat kell: egyetem, év” (Pszichológus) → kiváltva: „Okleveles iskolapszichológus és magyar tanár · Konstantin Filozófus Egyetem, Humán Kar, Nyitra, 1992-1997” (E7)
- „Adat kell: szakirány” (Gyógypedagógus) → kiváltva: „Gyógypedagógus, tanulásban akadályozottak szakirány · Nyugat-magyarországi Egyetem, Apáczai Csere János Kar, Győr, 2013-2016” (E7)
- „Adat kell: képzések listája” → marad (nincs válasz).
- „Lelkesedésből és tervezetten dolgozunk.” idézet (Klára / Art in Coaching) → marad, a cetli title-je kiegészítve: Klára kikerült a csapatból, maradhat-e az idézet.
- JSON-LD Person: + alternateName „Margó”, + alumniOf a két egyetemmel.


- header.html, cta-band.html, head.html → nincs kérés, nem változott.
- footer.html → apró pontosítás: „szorongásoldó csoportok” → „szorongásoldó foglalkozások” (a Merész Macska egyéni).


- „Ki vár a műhelyben?” H2 marad „pszichológus és gyógypedagógus” (Nem érthető 7: iskolapszichológus?). A végzettséglista a főoldalon marad (Nem érthető 8: vonatkozik-e rá a „nem kellenek a végzettségek”).
- E7 „holisztikus” / „Fő profilja...” mondat: nem a főoldal soraiban volt, nem építettem be (Nem érthető 6).
- CSS kell: /tmp/claude-0/s/101641873897/scratchpad/css-A.css (`.creds small` a végzettség-részletekhez).

### B csoport: Rólunk

| Tétel | Állapot | Megjegyzés / cetli |
|---|---|---|
| Ált. 1 (márkanév külön) | kész | Az új szövegekben „Csodabogár Fejlesztő Műhely”. |
| Ált. 2 (Merész Macska 10 év) | nem érinti | A Rólunk oldalon nincs korhatár. |
| Ált. 3 (gyerekarc) | nem érinti | Fotók a fotós agentnél. |
| Ált. 5 („Kedves Szülők…”) | kihagyva | A Rólunk oldalon nincs egyértelmű helye (CTA-sáv vagy Kapcsolat). Jelentve. |
| Ált. 6 (Simon András mottó) | kész | Már szerepelt (hero + Bemutatkozás). |
| Rólunk 1 (bemutatkozás, E9) | kész | Margaréta első személyű szövege (2 bekezdés) került előre. A „két szakmát hozott” bekezdés törölve (ellentmondott a „három terület”-nek), a játék/kis lépések/szülők rész egy semleges bekezdésben maradt. A „3-4 személyes mondat” cetli törölve. Az „alapítója?” cetli maradt (nem jött rá válasz). |
| Rólunk 2 (2016, megyei szint, E9) | kész | „Törekszem az együttműködésre…” a Bemutatkozásba, „holisztikus” helyett „a magas szintű szakmai munka”. A 2016/megyei szint mondat az „Így lett a Csodabogár” bevezetőjébe. Új cetli: „Adat kell: honnan jött a Csodabogár név?” |
| Rólunk 3 (végzettségek, E7) | kész | Okleveles iskolapszichológus és magyar tanár (Konstantin Filozófus Egyetem, Humán Kar, Nyitra, 1992-1997); Gyógypedagógus, tanulásban akadályozottak szakirány (NYME Apáczai Kar, Győr, 2013-2016). „További képzések”, „Korábbi munkahelyek” cetli marad. JSON-LD: alumniOf + foundingDate 2016. Jelölés: `<span class="creds__text">… <small>…</small></span>` (CSS: css-B.css). |
| Rólunk 4 (E7 „EREDMÉNYEK”) | kihagyva | E9 felülírja (alapértelmezett 5. döntés). A „Fő profilja…” mondat nem került be. |
| Rólunk 5 (idővonal) | kész | Időrendben 7 elem (a két 2016-os egy kártyában, hogy a 7 oszlopos desktop-rács maradjon): 2016 megalakul + Facebook, 2017 első tábor, 2021 állatasszisztált foglalkozások (cetli: „Ellenőrizendő: kivel indultak?”, „de. Simon” kérdés, Zafírhoz nem kötve), 2022-2023 „Légy a saját hősöd!” (új), 2022-2024 anyák napi élményfestés Klárával (cetli: „Ellenőrizendő: Klára itt maradhat?”), 2025 első MOZAIK, 2026 tizedik tábor. A régi évszám-cetlik törölve. |
| Rólunk 6 (csapat koncepció) | részben | Bevezető átírva a jelenlegi csapatra; cetli: „Ellenőrizendő: csak a jelenlegiek?” (cím maradt). |
| Rólunk 7 (Margaréta kártya) | kész | Leírás: „Az egyéni foglalkozások, illetve a csoportfoglalkozások szakmai vezetője.” A szerepsor maradt. |
| Rólunk 8 (Zafír) | kész | Második mondat törölve. |
| Rólunk 9 (Halász-Szántói Emese) | kész | Szerep: gyógypedagógiai asszisztens; leírás: Zafír és Csillag gazdája. Két cetli törölve. |
| Rólunk 10 (Villám Emese) | kész | Név, szerep („a Barátságtábor segítője”), leírás („Képzésben lévő pszichológus és művészetterapeuta.”). Cetli törölve. |
| Rólunk 11 (Kati) | kész | Kártya törölve. |
| Rólunk 12 (Anita) | kész | Leírás átírva, névcetli törölve. Új cetli: „Ellenőrizendő: megnevezés” (művészetterapeuta vagy meseterapeuta). |
| Rólunk 13 (Klára) | kész | Kártya törölve. Partnercsík Art in Coaching marad cetlivel („Klára itt maradhat?”); az idézet-cetli title-je kiegészítve („Lelkesedésből…” az Art in Coaching oldaláról). |
| Rólunk 14 (fotók) | kihagyva | Fotós agent feladata. |
| Megválaszolt kérdések | kész | Minden Rólunk-cetli, amire válasz jött, cserélve. |
| CSS | kell | `/tmp/claude-0/s/101641873897/scratchpad/css-B.css`: `.creds__text` (span + small, felülírja az A agent `.creds small` padding-jét), `.team-grid` dense + 3 oszlop 1100px fölött (5 kártya). |
| Teszt | kész | build rolunk OK, test_site rolunk: 0 hiba; nincs – vagy —. |

### C csoport: Programok, Egyéni fejlesztés, Iskolaelőkészítő

- [x] programok.html Merész Macska: 10 éves kortól, "egyéni" meta, cetli szűkítve (alkalmak száma), data-tags + kisiskolas, fotóhely felirata: nem fotózunk gyerekeket, szöveg: szorongásoldó, egyéni
- [x] programok.html MOZAIK: nincs teendő
- [x] egyeni-fejlesztes 1. (felmérés bekezdés): már így van
- [x] egyeni-fejlesztes 2. eszközös mondat a 2. bekezdés végére (alapért. döntés 2.)
- [x] egyeni-fejlesztes 3. új diszlexia/diszgráfia bekezdés a 2. és 3. közé
- [x] egyeni-fejlesztes 4.: már így van
- [-] egyeni-fejlesztes 5. fotó: fotós agent feladata, kihagyva
- [x] iskolaelokeszites 1. lead csere (türelem + kitartás értelmezéssel, "Képességfelmérés előzi meg")
- [x] iskolaelokeszites 2. hero Időtartam: 45 perces, felmérés alapján meghatározott ideig; cetli -> "Adat kell: hetente hányszor?" (hero: 2 cetli)
- [x] iskolaelokeszites 3. Játékos felmérés: 3 alkalom x 45 perc, cetli törölve
- [x] iskolaelokeszites 4. Rendszeres: 45 perc/alkalom, felmérés alapján meghatározott ideig, cetli törölve
- [x] iskolaelokeszites 5. "Konzultáció" lépés, cetli törölve; szakaszcím: "Így halad az iskolaelőkészítő" (nem feltétlen egy év)
- [-] iskolaelokeszites 6-7. fotók: fotós agent
- [x] Build 3 oldal OK, test_site.py: 0 hibás nézet; nincs hosszú gondolatjel; CSS nem kellett

### D csoport: MOZAIK, Merész Macska

1. ERDŐ.jpg polaroid: KIHAGYVA (fotós agent dolga), a fotóhely marad.
2. Tíz kép: KÉSZ. 10 szimbólum sorrendben (ol), 7 új inline SVG ikon, "?" csempék és mindkét cetli törölve, "néhány" kimaradt. Új cetli: "Ellenőrizendő: ez az alkalmak sorrendje?"
3. 90 perc: KÉSZ. 6 lépés (Bevezető gyakorlatok / Mozgás, zene / Relaxáció / Dramatikus játék / Alkotás / Mese), magyarázó sorok és cetli törölve; "Mi történik" 2. bekezdés felsorolása igazítva.
4. "Mit visz haza": KÉSZ, teljes sky szakasz törölve; realistic doboz a "Mi történik" szakasz végére került, divider igazítva (wave, fehér).
5. Reális elvárás: KÉSZ, Margaréta szövege simítva.
6. Galéria fotók: KIHAGYVA (fotós agent), fotóhelyek maradnak.
7. GYIK különbség + JSON-LD: KÉSZ (10 év, "10 és 12 év között" mondat törölve, Merész Macska link).
8. GYIK elég + JSON-LD: KÉSZ (egyszeri ismétlés, első személy).
9. Kidolgozó: KÉSZ, fine-print helyén; "akkreditált" kivéve; cetli: képzés, akkreditáció.
10. Ez is érdekelheti MM kártya: KÉSZ (10 éves kortól, egyéni).
11. Töredékes e-mail bekezdés: KIHAGYVA (alapértelmezett döntés 2).


1. 10 éves kortól: KÉSZ (title, description, JSON-LD suggestedMinAge + description, H1, badge 10+, tény). The Coping Cat: lead + "Mit tanulnak" + JSON-LD alternateName.
2. Forma: egyéni tény: KÉSZ; hero cetli szűkítve (felső korhatár, alkalmak, hossz, nap).
3. Hero fotóhely felirata: KÉSZ ("Illusztráció, nem fotó..."), kép csere a fotós agenté.
4. Mit tanulnak: KÉSZ, Margaréta bekezdése a 2. bekezdés helyén; Coping Cat cetli -> csak "képzés".
5. "Mit visz magával": KÉSZ törölve, realistic a "Mit tanulnak" végére.
6. "Így halad a program": KÉSZ törölve cetlivel.
7. Galéria: KÉSZ törölve; dividerek: mit -> wave fehér -> gyik.
8. GYIK MOZAIK + JSON-LD: KÉSZ ("hangulatilag alul működő" -> "akiknek a hangulata tartósan nyomott").
9. GYIK szülő: KÉSZ, JSON-LD-be is felvéve.
10. kinek-after: változatlan.


build mindkét oldal OK; test_site: 0 hibás nézet; JSON-LD parse OK; nincs – —, nincs "12 év"/"12+".

### E csoport: Kutyás, Barátságtábor, Szülőkonzultáció, Galéria, Kapcsolat

- 1. hero tény: 50 perc, max 10 gyerek, cetli törölve. KÉSZ
- 2. Kinek H2: „Gyermekére ismer? Jól jönne egy kis bátorítás!” KÉSZ
- 3. H2 „Hogyan kapcsolódnak a gyerekek Zafírhoz?” + Margaréta 4 bekezdése (régi testvéres/bábozós mondat törölve). KÉSZ
- 4. Zafír-kártya: „Gazdája, felvezetője: Halász-Szántói Emese” + „Munkája: Csiga-Biga ... hivatásos terápiás kutyája”; felvezető-cetli törölve; Emese neve a Biztonság-dobozba és a GYIK-ba (+JSON-LD) is. KÉSZ
- 5. Kedvenc játéka: Csillag, a testvére. KÉSZ
- 6. Amit szeretnek: puha bundája, kedvessége. KÉSZ
- 7. realistic doboz szövege cserélve. KÉSZ
- 8. Alkalom menete 5 lépés cserélve (1. lépés: meglévő köszöntés + 3 csoportszabály), H2-cetli törölve. KÉSZ (értelmezés jelentve)
- 9. note-row szövege cserélve. KÉSZ
- 10. képek: NEM az én feladatom (fotós agent).


- 1. Általános rész: tartalom már fent volt; a „Biztonság” téma-nap átnevezve „A biztonságunk megőrzése”-re (Margaréta szava). KÉSZ
- 2. „Margaréta és Emese közösen szervezik” → „A táborban Villám Emese, képzésben lévő pszichológus és művészetterapeuta segít.” Cetli törölve. KÉSZ
- 3. Füredi-Balogh Anita neve és szerepe beírva (rendszeres meseterápiás foglalkozások); cetli Kontra Viktorra szűkítve. KÉSZ


- 1. Témák: már így volt (6 téma egyezik), nincs teendő. ELLENŐRIZVE
- 2. Merész Macska kártya: 12 → 10 éves kortól (meta + szöveg), meta kiegészítve „egyéni”-vel (E8). KÉSZ


- 1. hero note: „A gyerekek arcát nem mutatjuk. A képeken a kezek, az alkotások és Zafír a főszereplők.” Az engedély-cetli helyett szűkebb Ellenőrizendő cetli (minden programra érvényes-e). KÉSZ
- 2. ERDŐ.jpg a fotóhelyre: NEM az én feladatom (fotós agent).
- Megjegyzés: a „Viszlát jövő nyáron” fotóhely csoportképet ír (arcok!), és a meglévő gyerekfotók arcait a fotós agentnek kell ellenőriznie.


- Nincs közvetlen kérés. Általános 5. („Kedves Szülők! ... TANÁCSTALANNAK ÉRZIK MAGUKAT? ... kételyeik eloszlatásában is segítségükre lesznek”): a hero H1 már „Tanácstalannak érzik magukat?”, a lead kiegészült: „A gyermek fejlesztése mellett a kételyeik eloszlatásában is szívesen segítünk.” KÉSZ
- Űrlap: nincs új mező. Merész Macska választó: korhatár nincs kiírva, nem kell változtatni.


- build mind az 5 oldalra: OK
- test_site.py (5 oldal, 1440 + 390px): 0 hibás nézet
- hosszú gondolatjel, „12 éves”, „holisztikus”, „nem rontott el”: nincs találat a fájljaimban
- CSS: nem kellett (css-E.css nem készült)
