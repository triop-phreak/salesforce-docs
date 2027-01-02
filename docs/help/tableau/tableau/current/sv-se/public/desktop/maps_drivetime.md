---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66ac6851d3566d5a4c1921e53f8ff9e5bca04cd6a03e1060dadc3eecf41c8a8c
title: Analysera markeringar på en karta med körtid
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1601e38d12facc8e809e20bd923d80df003558537f72863ecfeaff0eba68e3fd
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Analysera markeringar på en karta med körtid

Från och med Tableau version 2026.2 kan du använda verktyget Körtidsval för att välja markeringar på en karta baserat på restid från en punkt. När du klickar och drar på kartan skapar Tableau en körtidsgräns som väljer alla markeringar inom den körtid du anger.

## När ska du använda Körtidsval?

Verktyget Körtidsval fungerar med kartvisualiseringar som innehåller:

- geografiska koordinater, som latitud och longitud
- platsbaserade markeringar
- standardkartlager

Det här verktyget är praktiskt när du vill göra följande:

- Analysera platser inom en viss pendlingstid.
- Få en bild av ett serviceområde.
- Planera försäljningsområden baserat på hur lång tid det tar att köra dit.
- Analysera återförsäljarplatser baserat på lokala körsträckor.

Tänk på följande när du använder verktyget:

- **Tidsgräns**: Den maximala restiden är 60 minuter. På grund av detta bör du använda verktyget på en zoomnivå som visar en stad snarare än en hel region eller ett helt land.
- **Vägnät**: Verktyget fungerar bäst i bebyggd miljö med vägar. Kontrollera att det finns vägar i dataområdet genom att aktivera gator i kartans bakgrundslager.
- **Internet krävs**: Du måste ha en aktiv internetanslutning för att beräkna körgränser.

### Så här skiljer sig verktyget Körtidsval från andra markeringsverktyg

Den unika fördelen med Körtidsval är att verktyget tar hänsyn till faktiska vägnät, enkelriktade gator och motorvägsbegränsningar. Detta ger en mer realistisk bild än ett vanligt cirkelverktyg.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Markeringsverktyg</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rektangel</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radial</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lasso</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Körtid</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Form</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rektangel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cirkel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Frihandsbana</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Polygon för körtid</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bas</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visuell gräns</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Avstånd som en rak linje</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visuell gräns</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Restid och rutt</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nätverk krävs</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sträcker sig utanför vy</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nej</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ja</td></tr></tbody></table>

Precis som med radialverktyget kan du använda verktyget Körtidsval för att välja markeringar som sträcker sig bortom den aktuella kartvyn. Du behöver inte zooma ut för att få med avlägsna markeringar. Om vägnätet för med sig gränsen utanför vyn förblir de dolda markeringarna markerade.

## Så här använder du verktyget Körtidsval

### Steg ett: Aktivera markeringsverktyget

Du kan aktivera verktyget Körtidsval på två sätt:

- **I verktygsfältet:** I kartans verktygsfält väljer du ikonen Körtidsval. ![Ikon för körtidsval](/tableau/current/sv-se/public/desktop/sv-se/Img/Maps_iso_icon.png) Det här verktyget visas bredvid rektangelverktyget, radialverktyget och lassomarkering.
- Kortkommando: Tryck på T.

### Steg två: Välj ett område på kartan

- **Ett val:** Klicka och håll startpunkten på kartan och dra sedan utåt för att utöka körtidsgränsen. Ju längre du drar, desto större blir körtidsområdet. Släpp musknappen för att slutföra. Tableau väljer alla markeringar innanför gränsen.
- **Flerval**: Om du vill lägga till något i en befintlig markering håller du ned Ctrl (Windows) eller Cmd (Mac) medan du drar.
- **Rensa en markering**: Välj ett tomt område på kartan eller växla till ett annat markeringsverktyg för att välja en ny uppsättning markeringar.

När du arbetar med verktyget ändras det på följande sätt beroende på vad du gör:

- Markören ändrar form för att visa att du är i läget för körtidsval.
- En färgad gränslinje visar körtidsområdet när du drar.
- Gränsen uppdateras dynamiskt i realtid för att visa mellanliggande beräkningar när du ändrar hur långt du drar.  
      
    ![Markering av körtidsområde i praktiken.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_iso_demo.gif)

Beräknar hur många laddstationer för elbilar på nivå 3 det finns inom 10 minuters körtid från centrala Seattle.

### Felsöka körtidsval

Det visas ett meddelande om att jag behöver nätverksåtkomst för körtidsval

Körtidsval är beroende av karttjänster i realtid för att beräkna exakta gränser. Om du förlorar nätverksåtkomsten blir verktygsikonen nedtonad och inaktiv. Tableau visar meddelandet ”Nätverkstillgång krävs för körtidsval”. Om du råkar ut för detta kontrollerar du internetanslutningen eller kontrollerar med administratören att nätverkets brandvägg tillåter åtkomst till Mapbox och nödvändiga kart-API:er.

Ikonen är nedtonad eller inaktiv

Kontrollera internetanslutningen. Kontrollera att nätverkets brandväggar tillåter trafik till karttjänster.

Markeringsgränsen ser ojämn eller asymmetrisk ut

Körtidsberäkningarna utgår från verkliga vägnät. Enkelriktade gator, motorvägar, förbud mot svängar och lokala vägförhållanden påvekar den slutliga gränsen.

Inga markeringar har valts

Kontrollera att kartan innehåller aktiva markeringar innanför gränsområdet och att underliggande data innehåller giltiga geografiska koordinater. Du kan också prova med att dra markören längre utåt för att utöka körtidsradien.

Kortkommandot startar inte verktyget körtidsval

Ibland kanske kortkommandot inte fungerar som förväntat. Om kortkommandot inte fungerar väljer du ikonen direkt i kartans verktygsfält.