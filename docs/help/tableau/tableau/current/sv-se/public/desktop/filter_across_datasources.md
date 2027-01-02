---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc2d9855fe62fdfe145b6ab421e12a19f7908bf4a6caa51f052250aa8a138295
title: Filtrera data i flera olika datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/filter_across_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/filter_across_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9047d3cf145823cd9e775f11976607d4f06acbb7b2b784bd9270afc8abd6072
description: Filter data across multiple data sources using a common field and relationships.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Filtrera data i flera olika datakällor

När du arbetar med flera datakällor i en arbetsbok kan det hända att du vill jämföra data mellan dem med ett fält som de har gemensamt. Det gör du genom att lägga till ett filter över flera primära datakällor.

Till exempel visar följande instrumentpanel orderantalet, genomsnittlig försäljning och genomsnittlig vinst för kunder. Den innehåller tre vyer. Alla vyerna använder olika datakällor som primär datakälla och dessa datakällor har alla ett fält gemensamt: Kundnamn. Det finns också ett filterkort i vyn för Kundnamn.

![Ett stapeldiagram, ett kolumndiagram och en lista över kundnamn med kryssrutor.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource1.png)

Det här är en intressant instrumentpanel med mycket nyttig information, men det kan hända att du vill uppdatera alla vyerna i instrumentpanelen samtidigt baserat på den kund du analyserar. Till exempel kanske du vill se den genomsnittliga försäljningen, vinsten och antalet ordrar du har mottagit från en av dina kunder, Aaron Riggs.

Det kan du göra genom att filtrera alla tre datakällor efter fältet Kundnamn.

Följ stegen nedan för att läsa om hur du filtrerar data över flera datakällor.

### Innan du sätter igång bör du känna till följande:

Från och med version 10.0 kan du filtrera data över flera primära datakällor. Du kan inte filtrera data över sekundära datakällor. För närvarande finns det inte stöd i Tableau Desktop för filtrering av data över ett arbetsblads sekundära datakälla.

Om du vill filtrera data över flera sekundära datakällor bör du överväga följande alternativ:

- Koppla ihop tabeller som är i samma datakälla, i stället för att blanda dem. Mer information finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm).
- Skapa en korsdatabaskoppling om dina tabeller är i olika datakällor. Mer information finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm).
- Gör den primära datakällan till sekundär datakälla och den sekundära datakällan till primär. **Obs!** Detta fungerar inte alltid beroende på vilken detaljnivå du vill ha i den slutliga vyn.

**Obs!** Du säkerställer att datasträngar med versaler och gemener blandat behandlas som skiftlägesokänsliga i filtret genom att skapa ett beräknat fält med strängfunktionen UPPER(). Sedan skapar du filterförhållandet med det beräknade fältet.

Fler frågor och svar om korsfilter för datakällor finns i foruminlägget [Cross data-source filtering FAQs](https://community.tableau.com/docs/DOC-9111) i Tableau Community.

### Definiera relationer mellan dina datakällor

Innan du kan skapa relationer mellan datakällor måste du säkerställa att det finns ett gemensamt fält mellan datakällorna du mappar. Fälten behöver inte ha samma namn i de olika datakällorna, men de bör ha vissa data gemensamt.

När du har identifierat de gemensamma fälten måste du skapa relationer mellan den, eller _mappa fälten_ till varandra.

Om fälten råkar ha samma namn kan det hända att Tableau identifierar dem som relaterade automatiskt. Du kan ändra en befintlig relation som skapades automatiskt av Tableau, eller så kan du skapa en ny relation mellan två fält i olika datakällor genom att följa proceduren nedan.

Definiera en relation mellan två datakällor:

1. Välj Data \> Redigera relationer.
2. Gör följande i dialogrutan Redigera relationer:

- Välj en datakälla som Primär datakälla och välj en datakälla som Sekundär datakälla.
- Välj Anpassad.
- Klicka på Lägg till för att definiera en relation mellan fält som har olika namn.

Du kan redigera en befintlig relation genom att markera fälten till höger och sedan klicka på Redigera.

4. I dialogrutan Lägg till/redigera fältkartläggning gör du följande och klickar sedan på OK.

- Under Primärt datakällfält väljer du ett fält.
- Under Sekundärt datakällfält väljer du ett fält med liknande data som i fältet du valde som primär datakälla.

Mer information om hur du redigerar relationer finns i [Kombinera data](https://help.tableau.com/current/public/desktop/sv-se/multiple_connections.htm#step4relationships).

**Obs!** När du har definierat relationerna behöver du inte aktivera kombinationer (det vill säga du behöver inte klicka på länkikonen i rutan Data) för att filtrera över datakällorna.

Mer information om skillnaden mellan primära och sekundära datakällor finns i [Kombinera data](https://help.tableau.com/current/public/desktop/sv-se/multiple_connections.htm#primarysecondary).

### Lägga till ett filter till vyn

När du har definierat relationerna mellan dina datakällor går du till ett av arbetsbladen och drar en dimension till hyllan Filter. Sedan väljer du att inkludera eller exkludera data från vyn. Mer information om hur du filtrerar data finns i [Filtrera data från dina vyer](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm).

**Valfritt steg**: Visa ett filterkort i vyn. Högerklicka på fältet i hyllan Filter och välj Visa filter. Ett filterkort för fältet visas i vyn.

Mer information om filterkort (tidigare kallade snabbfilter) finns i [Visa interaktiva filter i vyn](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm#ShowFilter).

### Tillämpa filter på dina arbetsblad

När du har konfigurerat filtret kan du tillämpa det på alla arbetsblad i arbetsboken som använder relaterade datakällor, eller så kan du tillämpa det på utvalda arbetsblad.

- Du tillämpar filtret på alla arbetsblad som använder relaterade datakällor genom att högerklicka på hyllan Filter och välja Tillämpa på arbetsblad > Alla som använder relaterade datakällor.

Fältet Kundnamn läggs till på hyllan Filter på alla arbetsblad som använder en relaterad datakälla. En ikon läggs till bredvid fältet på hyllan Filter som indikerar att filtret tillämpas på flera datakällor.

![En ikon bredvid ett fält på hyllan Filter som indikerar att filtret tillämpas på flera datakällor.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource2.png)

Om du hovrar över fältet på hyllan Filter i ett arbetsblad visas information om typen av filter, källfältet för filtret och andra blad som filtret gäller.

![Markören hovrar över ett fält på hyllan Filter och information om typen av filter, filtrets källfält och andra blad som filtret tillämpas på visas.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource3.png)

- Du tillämpar filtret på utvalda arbetsblad genom att högerklicka på fältet på hyllan Filter och välja Tillämpa på arbetsblad > Utvalda arbetsblad.

Fältet Kundnamn läggs till på hyllan Filter på de arbetsblad du har valt. En ikon läggs till bredvid fältet på hyllan Filter som indikerar att filtret tillämpas på utvalda arbetsblad.

![En ikon bredvid ett fält på hyllan Filter som indikerar att filtret tillämpas på valda arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource12.png)

På instrumentpanelen uppdateras alla tre vyerna när du filtrerar vyn ned till Aaron Riggs och du kan se att Aaron genomförde ordrar 2010, 2011 och 2013 och spenderade i snitt 3 700 dollar. Den genomsnittliga vinsten för dessa ordrar var omkring 1 000 dollar.

![Tre stapeldiagram som visar orderantal, försäljning och vinst.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource5.png)

## Källfält och målfält

När du tillämpar ett filter på flera datakällor skapar du ett källfält och ett eller flera målfält. Både källfält och målfält visas på hyllan Filter i respektive arbetsblad.

Källfältet är fältet du filtrerar med.

Målfältet på ett arbetsblad är ett fält från en annan datakälla som relaterar till källfältet. Det här är fältet som faktiskt filtreras på arbetsbladet.

Källfältet fastställer data som inkluderas i eller exkluderas från målfälten. Anta till exempel att du har tre arbetsblad som använder tre separata datakällor (A, B och C) som primär datakälla. Alla datakällorna har ett fält gemensamt (frukt) och data är följande:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frukt från datakälla A</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frukt från datakälla B</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Frukt från datakälla C</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Äpplen</td><td class="BodyE-Column1-Body2">Äpplen</td><td class="BodyD-Column1-Body2">Äpplen</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Apelsiner</td><td class="BodyE-Column1-Body1">Grapefrukt</td><td class="BodyD-Column1-Body1">Grapefrukt</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Bananer</td><td class="BodyE-Column1-Body2">Apelsiner</td><td class="BodyD-Column1-Body2">Apelsiner</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">&nbsp;</td><td class="BodyE-Column1-Body1">Päron</td><td class="BodyD-Column1-Body1">Tomater</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Bananer</td></tr></tbody></table>

Om fältet Frukt från datakälla A är källfältet för korsfilter för datakällor är data som visas för målfälten följande:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frukt från datakälla A – källfält</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">Frukt från datakälla B – målfält</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">Frukt från datakälla C – målfält</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Äpplen</td><td class="BodyE-Column1-Body2">Äpplen</td><td class="BodyD-Column1-Body2">Äpplen</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Apelsiner</td><td class="BodyE-Column1-Body1">Apelsiner</td><td class="BodyD-Column1-Body1">Apelsiner</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Bananer</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">Bananer</td></tr></tbody></table>

Data som inte stämmer överens med data i källfältet exkluderas från målfälten och visas inte i arbetsbladen eller filterkorten.

På hyllan Filter indikeras källfält med antingen en ![Ikonen som indikerar att filter tillämpas på flera datakällor.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource7.png)\-ikon när källfältet tillämpas på arbetsblad med en relaterad datakälla eller en ![Ikonen som indikerar att källfältet tillämpas på valda arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource10.png)\-ikon när det tillämpas på utvalda arbetsblad. Målfälten indikeras med en ![Ikonen för målfält som visas på kortet Filter.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource8.png)\-ikon på fältet på hyllan Filter. De indikeras också med en ![Ikonen som indikerar att filter tillämpas på flera datakällor.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource9.png)\- eller ![Ikonen som indikerar att målfältet tillämpas på valda arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/cross_datasource11.png)\-ikon bredvid fältet på hyllan Filter.