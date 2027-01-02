---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebad48e9eec885bf623bff3cc4d71f9ece9f478ab6f418d25bd8c3c2080cef57
title: Komponerbara datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67ea4215ff43ee69ea928768e470fb3fa4713ae9da04c8c21c873aff97a46732
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Komponerbara datakällor

Från och med Tableau 2026.2 kan du skapa publicerade datakällor (PDS) och utöka och publicera en publicerad datakälla.

- **Sätta samman publicerade datakällor**: Relatera flera publicerade datakällor i datamodellen och använd det kombinerade resultatet som en ny publiceringsbar datakälla, så att de ursprungliga datakällorna förblir oförändrade.
- **Publicera en utökad publicerad datakälla**: Anslut till en publicerad datakälla, åsidosätt semantiska definitioner (som att byta namn på fält eller skapa nya beräkningar) och publicera sedan den ändrade versionen som en ny datakälla.

## Bookshop-exempel

Ta till exempel två befintliga publicerade datakällor: (1) _Bookshop Sales_ (Bokhandelns försäljning) och (2) _Book, Edition och Publisher_ (Bok, utgåva och utgivare).Tänk dig att varje bokhandlare har sin egen försäljningsdatakälla som heter _Bookshop Sales_ (Bokhandelns försäljning) och att datakällan _Book, Edition, and Publisher_ (Bok, utgåva och utgivare) hanteras centralt av lagret.

Om du är en lokal bokhandlare kan du ansluta både till den egna butikens _Bookshop Sales_ (Bokhandelns försäljning) och lagrets _Book, Edition, and Publisher_ (Bok, utgåva och utgivare).På fliken Datakälla placeras behållare automatiskt runt varje enskild datakälla för tydlighetens skull.Du kan skapa en relation mellan datakällorna för att skapa den nya sammansatta datakällan _Detailed Sales_ (Detaljerad försäljning).

![en datamodell med namnet Detailed Sales (Detaljerad försäljning) med två sammankopplade publicerade datakällor med en relationsnudel](/tableau/current/sv-se/pro/desktop/sv-se/Img/pds_detailedsales.png)

Om du öppnar ett arbetsblad och ändrar semantiken i rutan Data **utökar** du datakällan _Detailed Sales_ (Detaljerad försäljning).Du kan till exempel skapa ett beräknat fält för **försäljningspriset** med formeln `[Price]*(1-[Discount])`.**Priset** finns i tabellen Edition (Utgåva) i _Book, Edition, and Publisher_ (Bok, utgåva och utgivare) och **rabatten** finns i föreningen Sales (Försäljning) i _Bookshop Sales_ (Bokhandelns försäljning).

Om du vill dela den nya datakällan med andra i butiken kan du publicera arbetet som en egen utökad, sammansatt datakälla.

## Publicera en utökad publicerad datakälla

I Tableau 2026.2 och senare kan du publicera semantiska åsidosättningar på en publicerad datakälla i stället för att behålla ändringarna i en arbetsbok som en lokal datakälla.

1. Anslut till en publicerad datakälla.
2. Gör önskade ändringar, som att lägga till beräkningar, skapa uppsättningar eller ändra fältnamn och egenskaper.När det handlar om att utöka datakällor kallas dessa **åsidosättningar**.
3. Publicera din version av datakällan med ett unikt och beskrivande namn.

## Sätta samman publicerade datakällor

I Tableau 2026.2 och senare kan flera publicerade datakällor relateras till varandra i en arbetsbok eller i skissblocket för en ny publicerad datakälla.Än bättre är att den datamodell som innehåller flera publicerade datakällor kan publiceras som en ny publicerad datakälla.

1. Anslut till en publicerad datakälla.
2. Använd knappen **Lägg till publicerad datakälla** på arbetsytan på fliken Datakälla för att ansluta till fler publicerade datakällor.
    
    **Obs!**: Sammansättning stöds bara mellan publicerade datakällor.Du kan inte sätta samman en lokal platt fil direkt i en publicerad datakälla.Publicera först den platta filen och använd den sedan som en publicerad datakälla.
3. Konfigurera en relation mellan tabeller i datakällorna.
4. (Valfritt) Utöka datakällorna efter behov, till exempel genom att ändra fältnamn eller skapa beräkningar.
5. (Valfritt) Publicera med ett unikt och beskrivande namn.

## Arv och dataaktualitet

**Anslutningstyp**

När du använder en publicerad datakälla i en utökad eller sammansatt datakälla bör du noga överväga om du vill ansluta live eller använda ett extrakt.

Om lagret i föregående exempel lägger till nya titlar i datakällan _Book, Edition, and Publisher_ (Bok, utgåva och utgivare), så visas dessa titlar i datakällan _Detailed Sales_ (Detaljerad försäljning) vid olika tidpunkter beroende på typen av anslutning.

- Om du ansluter live speglar _Detailed Sales_ (Detaljerad försäljning) nya data varje gång lagret uppdaterar datakällan eller läser in den på nytt.
- Om du använder ett extrakt innehåller _Detailed Sales_ (Detaljerad försäljning) ett extrakt av _Book, Edition, and Publisher_ (Bok, utgåva och utgivare), inte ett nytt extrakt av dess underliggande datakälla.När du letar efter de nya titlarna i _Detailed Sales_ (Detaljerad försäljning) behöver du ta hänsyn till när _Book, Edition, and Publisher_ (Bok, utgåva och utgivare) uppdateras.

**Åsidosättningar**

När du utökar en datakälla lägger du till ändringar i den underliggande publicerade datakällan, du ändrar inte källan direkt.Om du åsidosätter attribut för den underliggande datakällan – som att byta namn på ett fält – påverkas inte dina ändringar när den underliggande datakällan uppdateras.

Du kan när som helst öppna menyn för din lokala datakälla och granska de åsidosättningar du har gjort.

![menyn Datakälla med alternativet för att granska åsidosättningar](/tableau/current/sv-se/pro/desktop/sv-se/Img/pds_reviewoverridesmenu.png)

I dialogrutan **Granska åsidosättningar** visas en sammanfattning av det som lagts till eller ändrats på något sätt.Du kan välja att återställa flera åsidosättningar med ett enda klick.

![ett exempel på en dialogruta för att granska åsidosättningar, som visar tillagda, ändrade och dolda åsidosättningar](/tableau/current/sv-se/pro/desktop/sv-se/Img/pds_reviewoverridesdialog.png)

I Tableau 2026.2 spårar dialogrutan Granska åsidosättningar följande:

- Byta namn på fält
- Skapa beräkningar
- Skapa grupper
- Skapa klasser
- Kombinera fält
- Dölja fält

**Obs!** Planen är att lägga till fler åsidosättningar, som att ändra fältbeskrivningar, ändringar av diskret/kontinuerlig och mätvärde/dimension, datatyp, räkenskapsårets början samt standardvärden för sortering, färg och form.Dessa spåras dock inte i åsidosättningarna från och med Tableau 2026.2.

## Information om terminologi

En **publicerad datakälla** är en datakälla som publicerats i Tableau Cloud eller Tableau Server som en fristående resurs.Du kan bygga publicerade datakällor på webben eller publicera dem från Tableau Desktop.Publicerade datakällor kan både utökas och sättas samman.Att utöka syftar på att åsidosätta (det vill säga lägga till eller ändra) semantiska definitioner.Att sätta samman handlar om att kombinera flera publicerade datakällor.

En lokal datakälla är datakällan så som den finns i en arbetsbok.En lokal datakälla kan vara en platt fil, en direkt eller en virtuell anslutning till en databas eller en anslutning till en publicerad datakälla.**Utökningen** sker inuti den lokala datakällan.Det som är nytt i Tableau 2026.2 är möjligheten att publicera den utökade datakällan i stället för att behålla tilläggen lokalt i arbetsboken som en lokal datakälla.

En **sammansatt datakälla** är en datakälla vars datamodell innehåller två eller fler publicerade datakällor.Innan Tableau 2026.2 gick det bara att kombinera publicerade datakällor ett blad i taget med hjälp av datakombination, vilka bara kunde publiceras som en arbetsbok, inte som en publicerad datakälla.I Tableau 2026.2 och senare kan du relatera publicerade datakällor till varandra och publicera resultatet som en ny datakälla.

## Tillgång till datakällor

När du arbetar med utökade eller sammansatta datakällor måste du ha tillgång till alla inblandade datakällor.Det finns ingen partiell tillgång till en sammansatt datakälla.Det innebär att om en användare inte har behörighet att ansluta till datakällan _Bookshop Sales_ (Bokhandelns försäljning) från det föregående exemplet, så kan den användaren inte komma åt den sammansatta datakällan _Detailed Sales_ (Detaljerad försäljning).

## Beroendegränser

Sammansatta eller utökade datakällor bygger på andra publicerade datakällor och bildar en kedja av beroenden.Tableau begränsar hur många publicerade datakällor en sammansatt eller utökad datakälla kan vara beroende av och hur djupt de kan kapsla för att skydda prestanda och tillförlitlighet.

- **Totala beroenden**: Antalet publicerade datakällor i en datakällas ursprung uppströms (i sig plus varje PDS som den bygger på).
    
    - Om samma publicerade datakälla visas flera gånger i beroendekedjan för PDS:er räknar Tableau den en gång för varje användning.En datakälla som återanvänder samma PDS uppströms på flera ställen kan nå den totala beroendegränsen även när antalet distinkta PDS:er är lägre.
- **Kapslingsdjup**: Längden på den längsta kedjan av kapslade källor.En datakälla som bygger direkt på en publicerad datakälla har ett djup på 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Gräns</td><td>Standard</td><td>Felmeddelande</td><td>Kontrolleras när</td></tr><tr><td>Datakällor per sammansatt datakälla</td><td>500</td><td>För många datakällor i den sammansatta datakällan.</td><td>Du öppnar eller använder en sammansatt datakälla, inklusive läser in en arbetsbok med hjälp av datakällan.</td></tr><tr><td>Totala beroenden</td><td>100</td><td>Publicering av en datakälla med fler än 100 PDS-beroenden stöds inte.</td><td>Du publicerar en sammansatt datakälla.</td></tr><tr><td>Kapslingsdjup</td><td>20</td><td>Publicering av en datakälla med fler än 20 kapslade lager stöds inte.</td><td>Du publicerar en sammansatt datakälla.</td></tr></tbody></table>

Det är viktigt att notera att de här beroendegränserna är tekniska säkerhetsåtgärder och de flesta datakällor kommer aldrig att nå dem.

### Varför är publiceringsgränserna lägre än de övergripande gränserna?

Att hålla publiceringsgränserna (100/20) lägre än den totala gränsen (500) förhindrar fel om egna beroenden läggs till för en källa uppströms vid ett senare tillfälle.Tack vare den här bufferten kan källor nedströms fortsätta att fungera även när det uppstår problem uppströms.

### Begränsningar för sammansatta publicerade datakällor

**Extrakt**

I Tableau 2026.2 är det bara sammansatta livedatakällor som kan publiceras som en fristående datakällsresurs.Du kan däremot publicera en arbetsbok som innehåller en extraherad, sammansatt datakälla.Extraktet måste tas med Tableau Desktop eftersom extrahering av sammansatta datakällor på webben inte är tillgängligt i den här versionen.Vi planerar att komma till rätta med de här extraktbegränsningarna i framtida versioner.

**Dataanslutningar**

Alla datakopplingar har inte stöd för sammansatta datakällor.Komponerade datakällor är inte tillgängliga i kuber eller anslutningar med hjälp av lagrade procedurer.En förutsättning för att stödja komponernara datakällor är att en koppling dessutom måste ha stöd för korsdatabaskopplingar, vänsterkopplingar och LOD-uttryck (detaljnivå).

Specifika inkompatibla datakopplingar:

- Firebird 3
- Google Analytics
- JSON (eftersom JSON endast stöds som en enskild tabell)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP-koppling

**Korsdatabaskopplingar i sammansatta datakällor**

I Tableau 2026.2 används korsdatabaskopplingar i sammansatta datakällor i samtliga fall, även om de publicerade datakällorna använder samma anslutningar och inloggningsuppgifter för databasen.Vi planerar att komma till rätta med det här beteendet hos identiska anslutningar i framtida versioner.

**Inbäddade inloggningsuppgifter**

I den första versionen av komponerbara datakällor (juni och juli 2026) bevaras inte inbäddade inloggningsuppgifter för publicerade datakällor i komponerade datakällor.I stället uppmanas användarna att ange databasens användarnamn och lösenord, trots den underliggande datakällans inbäddade inloggningsuppgifter.Det här problemet har åtgärdats i Tableau Cloud 2026.2.5 och senare samt i underhållsversionen av Tableau Server och Tableau Desktop 2026.2.1 och senare.