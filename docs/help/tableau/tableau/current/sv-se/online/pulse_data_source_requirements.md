---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a372097a1f45586ff1cb07e5042a384ca31f2384e9bcce8d8c681eb67d3e0cb6
title: Konfigurera data för Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 454c99af2c830b911ebb0ce0f40b218a1147803b349499184c3009f8d77a813f
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera data för Tableau Pulse

Du skapar en mätvärdesdefinition i Tableau Pulse genom att ansluta till en publicerad datakälla i Tableau Cloud. Datakällan bör ha tidsseriedata som är fullständiga, välstrukturerade och tydligt etiketterade. Följ riktlinjerna i den här artikeln för att strukturera datakällan. Mer information om hur du skapar mätvärdesdefinitioner utifrån en datakälla finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

## Allmänna krav för datakällor

Se till att datakällan du arbetar med uppfyller följande kriterier.

- Det är en enda publicerad datakälla. Du kan inte ansluta till en datakälla som är inbäddad i en arbetsbok, och du kan inte ansluta till flera datakällor eller använda datakombination om du inte kombinerar data innan du publicerar datakällan. Datakällan kan vara ett extrakt eller en liveanslutning, och den kan använda en virtuell anslutning eller ansluta direkt till data.
- Du har behörigheterna Anslut, Visa och Skapa mätvärdesdefinitioner för datakällan.
- Datakällan innehåller:
    - Ett mätvärde som ska aggregeras som en summa, ett medelvärde, median, maximum eller minimum eller en dimension som ska aggregeras som antal eller antal (distinkt).
    - En tidsdimension för mätvärdets tidsserie. Tableau Pulse övervakar data över tid, så enstaka tidpunktsvärden ger inte ett giltigt mätvärde. De detaljnivåer som stöds för tidsserien är dag, vecka, månad, kvartal och år. Data som kräver en högre detaljnivå (timme eller minut) passar inte bra för Tableau Pulse.
    - Minst en dimension som kan användas för att filtrera data och insikter.

Tableau Pulse visar dimensionsnamn och värden som du kan lägga till som filter för mätvärden och i insiktstext. De här namnen och värdena i din datakälla bör vara lätta för andra att förstå. Följ de här rekommendationerna så att namnen och värdena passar med språket i Tableau Pulse för att skapa bästa möjliga upplevelse för Viewer-användare.

- Använd inledande versal istället för bara versaler.
- Använd mellanslag istället för bindestreck eller understreck för att avgränsa ord.
- Använd inte specialtecken.
- Använd inte booleska fält som visas som `true` eller `false`.
- Använd inte fält som består av ID:n eller andra strängar som är omöjliga att tolka.

Anpassade kalendrar, mål och tröskelvärden kräver att ytterligare data läggs till i datakällan. Information om hur du konfigurerar datakällan för de här funktionerna finns i [Krav för anpassade kalendrar](#ds-requirement-calendar) och [Krav för mål och tröskelvärden för datakällor](#ds-requirement-goals).

## Krav för anpassade kalendrar

Ställ in en anpassad kalender i Tableau Pulse om organisationen inte använder en gregoriansk standardkalender. Du kan till exempel definiera en kalender som följer standarden [National Retail Federation 4-5-4 calendar](https://nrf.com/resources/4-5-4-calendar).

En anpassad kalender måste definieras i datakällan och alla kalenderfält måste tillhöra samma tabell. Den anpassade kalendern behöver inte tillhöra samma tabell som dina mätvärdesdata. Om den anpassade kalendern finns i en separat tabell skapar du en relation mellan den tabellen och tabellen med mätvärdesdata.

Lägg inte till säkerhet på radnivå eller filter för datakällor som tar bort datum från kalendertabellen. Om du lägger till ett filter för transaktionstabellen i datakällan ska du se till att filteromfattningen endast är inställd på den tabellen och inte både den tabellen och relaterade tabeller. Mer information om hur du ställer in filteromfattningen för datakällor finns i [Skapa ett filter för datakällor](https://help.tableau.com/current/pro/desktop/sv-se/filtering_datasource.htm#create-filter).

Varje rad i den anpassade kalendern representerar ett datum och innehåller dessa fält.

- Referensdatum

- Det gregorianska standarddatum som du mappar till den anpassade kalendern
- Datatyp: datum
- Exempel: 2025-01-01

- Dag under året

- Datatyp: nummer (kontinuerlig dimension)
- Exempel: 333

- Vecka under året

- Datatyp: nummer (kontinuerlig dimension)
- Exempel: 48

- Månad under året

- Datatyp: nummer (kontinuerlig dimension)
- Exempel: 11

- Månadsnamn

- Datatyp: sträng
- Exempel: December

- Kvartal

- Datatyp: nummer (kontinuerlig dimension)
- Exempel: 4

- År

- Datatyp: nummer (kontinuerlig dimension)
- Exempel: 2024

Datumformatet i Tableau varierar beroende på vilken språkzon som användaren har ställt in och vissa fält används inte i alla språkzoner. Språkzoner som är inställda på japanska eller kinesiska visar till exempel ”månad under året” istället för ”månadsnamn”.

När du har lagt till den anpassade kalendern i datakällan konfigurerar du kalendern som en del av mätvärdesdefinitionen. Mer information finns i [Ställa in en anpassad kalender](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#custom-calendar).

### Validering av anpassad kalender

Se till att den anpassade kalendern är komplett, konsekvent och inte hoppar över några datum eller nummer. Följ riktlinjerna nedan för att säkerställa att din anpassade kalender är giltig.

- Alla fält finns för respektive referensdatum.
- Fälten har rätt datatyp.
- Den första posten i tabellen är det första referensdatumet.
- Referensdatumen är i kronologisk ordning.
- Alla årets dagar finns med som referensdatum, även om de skulle sakna affärsdata.
- Dag under året, vecka under året, månad under året och kvartal under året börjar med 1 och ökar i steg om 1, utan att några tal hoppas över.
- Det går 7 dagar på en vecka. Om ett år slutar med en ofullständig vecka måste nästa år börja med en ofullständig vecka, och de här två veckorna ska tillsammans innehålla 7 dagar. Om vecka 53 ett år till exempel har 2 dagar, så måste vecka 1 nästa år innehålla 5 dagar för att tillsammans bilda en 7-dagarsvecka, och vecka 2 skulle då innehålla dagarna 6-12.
- Månadsnamnet är konstant för alla månadsnummer över alla år i kalendern.
- Det går 4 kvartal på ett år.
- Varje kvartal börjar och slutar med en hel månad. Månader kan inte delas upp över olika kvartal.
- De två föregående kalenderåren ingår i datamängden. Mätvärden som har en jämförelse med föregående år använder dessa datum för att göra en korrekt jämförelse.
- Det finns fullständiga data till och med slutet av ett anpassat år. Om framtida data förs in i ett nytt anpassat år ska den fullständiga uppsättningen datum för det året inkluderas, men du ska inte inkludera mer än 4 år efter slutet av det aktuella anpassade året.

Tableau Pulse validerar fälten i den anpassade kalendern. Om det finns problem med din anpassade kalender visas ett felmeddelande som hjälper dig att felsöka kalendern.

| Problem | Exempel på felmeddelande |
| --- | --- |
| Överhoppat referensdatum | Det finns ett överhoppat referensdatum för datumet före den 1 februari 2026. Den anpassade kalendern måste innehålla alla datum under ett år. |
| Duplicerat referensdatum | Det finns en duplicerad post för 1 februari 2026. Ett referensdatum får bara förekomma en gång. |
| Överhoppad dag under året | Det finns en överhoppad dag under året den 1 februari 2026. Dagen under året måste öka med 1 utan några överhoppade siffror. |
| Överhoppad vecka under året | Det finns en överhoppad vecka under året den 1 februari 2026. Veckan under året måste öka med 1 utan några överhoppade siffror. |
| Ofullständig vecka under året | Det finns en ofullständig vecka under året för veckan innan 1 februari 2026. En vecka måste ha sju dagar. |
| För få dagar under året för att veckan under året ska vara möjlig | Veckan under året den 1 februari 2026 är inte giltig. En vecka måste ha sju dagar. |
| Överhoppad månad under året | Det finns en överhoppad månad under året för 1 februari 2026. Månaden under året måste öka med 1 utan några överhoppade siffror. |
| Inkonsekvent månadsnamn | Det finns ett inkonsekvent månadsnamn för 1 februari 2026. Månadsnamnet måste vara samma för alla motsvarande månader under året. |
| Månadsnamn saknas | Det finns inget månadsnamn för 1 februari 2026. Alla fält är obligatoriska för alla referensdatum. |
| Duplicerat månadsnamn | Månadsnamnet på 1 februari 2026 används redan för ett annat månadsnummer. Månadsnamnet måste motsvara ett enda månadsnummer. |
| Överhoppat kvartal | Det finns ett överhoppat kvartal den 1 februari 2026. Kvartalet måste öka med 1 utan några överhoppade siffror. |
| För få kvartal | Det finns färre än fyra kvartal för det år som slutar den 31 januari 2026. Ett år måste ha fyra kvartal. |
| För många kvartal | Det finns fler än fyra kvartal under ett år som börjar den 31 januari 2026. Ett år måste ha fyra kvartal. |
| För få månader under året för att kvartalet ska vara möjligt | Det kvartal som börjar den 1 februari 2026 är inte giltigt. Kvartalet får inte vara större än månaden under året. |
| Överhoppat år | Det finns ett överhoppat år den 1 februari 2026. Året måste öka med 1 utan några överhoppade siffror. |
| Fältet börjar inte på 1 | Den första dagen under året, veckan under året, månaden under året eller kvartalet har ett annat värde än 1 för det år som börjar 1 februari 2026. De här fälten måste börja med 1 i början av ett år. |
| Värdet är mindre än 1 | Dagen under året, veckan under året, månaden under året eller kvartalet är 0 eller har ett negativt värde för 1 februari 2026. Fältet måste börja på 1. |
| Kalendern slutar före dagens datum | Den anpassade kalendern slutar den 30 november 2025 och omfattar inte den aktuella perioden. Inkludera referensdatum till slutet av den aktuella anpassade kalenderns år. |

### Exempel på anpassad kalender

För att bättre förstå hur du ska strukturera din anpassade kalender kan du [ladda ner ett exempel på anpassad kalender](http://help.tableau.com/samples/en-us/pulse/pulse_custom_calendar.csv). I tabellen nedan visas tio rader från exemplet på anpassad kalender.

| Referensdatum | Dag under året | Vecka under året | Månad under året | Månadsnamn | Kvartal | År |
| --- | --- | --- | --- | --- | --- | --- |
| 2025-01-01 | 333 | 48 | 11 | December | 4 | 2024 |
| 2025-01-02 | 334 | 48 | 11 | December | 4 | 2024 |
| 2025-01-03 | 335 | 48 | 11 | December | 4 | 2024 |
| 2025-01-04 | 336 | 48 | 11 | December | 4 | 2024 |
| 2025-01-05 | 337 | 49 | 12 | Januari | 4 | 2024 |
| 2025-01-06 | 338 | 49 | 12 | Januari | 4 | 2024 |
| 2025-01-07 | 339 | 49 | 12 | Januari | 4 | 2024 |
| 2025-01-08 | 340 | 49 | 12 | Januari | 4 | 2024 |
| 2025-01-09 | 341 | 49 | 12 | Januari | 4 | 2024 |
| 2025-01-10 | 342 | 49 | 12 | Januari | 4 | 2024 |

## Krav för mål och tröskelvärden för datakällor

Du kan ställa in mål och tröskelvärden på två sätt: manuellt eller som en del av datakällan. Ett manuellt mål eller tröskelvärde är helt enkelt ett statiskt nummer som anges för ett enskilt mätvärde, så det finns inga datakällskrav. Ett mål eller tröskelvärde för en datakälla anges på definitionsnivå. De här målen eller tröskelvärdena använder ett fält från datakällan för att visa ett dynamiskt värde för mätvärdena baserat på den definitionen. Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal) och [Sätta manuella mål och tröskelvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_goals.htm).

Om du vill inkludera ett mål eller tröskelvärde för en datakälla som en del av en mätvärdesdefinition finns det ytterligare datakällsrelaterade aspekter att tänka på.

- Inkludera fältet som anger mål- eller tröskelvärdena som en del av datakällan som definitionen ansluter till. Mätvärdesdefinitioner ansluter endast till en datakälla, så du kan inte ansluta till en separat datakälla för data.
- Om mål- eller tröskelvärdesdata finns i en separat tabell från kärndefinitionsdatan skapar du en relation mellan de två tabellerna. Om du sammanfogar tabellerna istället för att relatera dem kan datakällan få dubbletter av mål- eller tröskelvärden. Mer information om att relatera data finns i [Använda relationer för dataanalyser med flera tabeller](https://help.tableau.com/current/online/sv-se/datasource_multitable_normalized.htm).
- Om du vill att ett mer detaljerat mål eller tröskelvärde ska visas när användarna använder dimensionsfilter på mätvärden ska du inkludera den detaljnivån i dina data. Annars visar Tableau Pulse det totala mål- eller tröskelvärdet för en dimension, även om data filtreras till en delmängd värden.

I de här två tabellerna visas exempel på datakällor med mål med olika detaljnivå. Om det inte finns mål- eller tröskelvärden för varje rad, till exempel om det bara finns ett månatligt mål, ska du bara inkludera det värdet en gång. Duplicera inte värdet på varje rad.

Dagliga mål för varje värde i en dimension
| Datum | Kontoansvarig | Försäljning | Säljmål (dagligen) |
| --- | --- | --- | --- |
| 2025-06-01 | Fred Suzuki | 658 | 600 |
| 2025-06-01 | Jane Johnson | 505 | 700 |
| 2025-06-01 | Laura Rodriguez | 623 | 650 |
| 2025-06-02 | Fred Suzuki | 678 | 600 |
| 2025-06-02 | Jane Johnson | 527 | 700 |
| 2025-06-02 | Laura Rodriguez | 656 | 650 |
| 2025-06-03 | Fred Suzuki | 607 | 600 |
| 2025-06-03 | Jane Johnson | 753 | 700 |
| 2025-06-03 | Laura Rodriguez | 558 | 650 |

 Månatliga mål för varje värde i en dimension
| Datum | Kontoansvarig | Försäljning | Säljmål (månatligen) |
| --- | --- | --- | --- |
| 2025-06-01 | Fred Suzuki | 658 | 15000 |
| 2025-06-01 | Jane Johnson | 505 | 17000 |
| 2025-06-01 | Laura Rodriguez | 623 | 16000 |
| 2025-06-02 | Fred Suzuki | 678 |  |
| 2025-06-02 | Jane Johnson | 527 |  |
| 2025-06-02 | Laura Rodriguez | 656 |  |
| 2025-06-03 | Fred Suzuki | 607 |  |
| 2025-06-03 | Jane Johnson | 753 |  |
| 2025-06-03 | Laura Rodriguez | 558 |  |