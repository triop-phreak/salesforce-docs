---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f456ef3784dc30597d0227e12cde01d0565aa6c40a0c55a477586b3b0ff91a05
title: Sidan Datakälla
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf45c31ea26855a60de748f4f9b75ba72acf91762c02c71a00b677ed8e91298b
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Sidan Datakälla

Du har möjlighet att ändra datakällan under din analys i Tableau. Det gör du på sidan Datakälla, som Tableau automatiskt skickar dig till efter att du har upprättat den första anslutningen till dina data. Du kan även komma åt sidan Datakälla genom att välja fliken **Datakälla** oavsett var i arbetsboken du befinner dig.

Sidan Datakälla består vanligtvis av fyra huvudområden: vänster ruta, arbetsyta, datarutnät och metadata- eller semantikrutnät.

![Sidan Datakälla som idenitifierar fyra huvudområden: vänster ruta, arbetsyta, datarutnät och metadatarutnät.](/tableau/current/sv-se/pro/desktop/sv-se/Img/environ_workspace_datasource_page.png)

**A.** [Vänster ruta](#Left): Visar den anslutna datakällan och andra uppgifter om dina data.

**B.** [Arbetsyta](#Canvas): logiskt lager – Arbetsytan öppnas med det logiska lagret där du kan skapa relationer mellan logiska tabeller.

**C.** [Arbetsyta](#Canvas): fysiskt lager – Dubbelklicka på en tabell i det logiska lagret för att komma till det fysiska lagret, där du kan lägga till kopplingar och föreningar mellan tabeller.

**D.** [Datarutnät](#Data): Visar de första 1 000 raderna med data som finns i Tableau-datakällan.

**E.** [Metadatarutnät](#Metadata): Visar fälten i datakällan som rader.

[Överst på sidan](#top)

* * *

## Vänster ruta

I den vänstra rutan på sidan Datakälla visas information om dina data, dvs. de data som Tableau Desktop är ansluten till. Du kan även använda den vänstra rutan för att lägga till fler anslutningar till datakällan för att skapa korsdatabaskopplingar.

- För filbaserade data visas filnamnet och arbetsbladen i filen i den vänstra rutan.
- För relationsbaserade data visas servern, databasen eller schemat samt tabellerna i databasen i den vänstra rutan.
- För kubdata (flerdimensionella data) visas inte den vänstra rutan.

## Arbetsyta

När du ansluter till relations- och filbaserade datakällor i Tableau kan du dra tabeller till arbetsytan för att börja ställa in din datakälla. Arbetsytan är uppdelad i två konceptuella lager: ett logiskt lager och ett fysiskt lager. Det logiska lagret visas som standard och synliggör relationerna mellan logiska tabeller. Om du vill växla till det fysiska lagret dubbelklickar du på en logisk tabell och börjar skapa kopplingar och föreningar mellan tabeller i det fysiska lagret.

Logiska tabeller kan ha beskrivningar som visas i verktygstipsen. De här verktygstipsen visas bara på fliken Datakälla.

Du kan lägga till en beskrivning genom att välja en tabell på arbetsytan och klicka på redigeringsikonen (pennan) bredvid beskrivningen i den nedre rutan.

![Verktygstipset för en tabell med en beskrivning av fältet och en markering runt avsnittet Beskrivning i den nedre rutan.](/tableau/current/sv-se/pro/desktop/sv-se/Img/environ_workspace_datasource_tabledescriptions.png)

Vid webbredigering är alla länkar i en beskrivning aktiva och öppnas direkt när du klickar på dem.

**Kuber**

När du arbetar med kubdatakällor kommer det att visas tillgängliga kataloger, frågor och kuber som du kan använda i längst upp på sidan Datakälla. Det gör att du kan ansluta till och analysera data från kubkällor inom Tableau.

### Uppdaterar din datakälla

Du kan uppdatera dina data när de ändras, beroende på vilken typ av data du är ansluten till. Om du till exempel är ansluten till ett dataextrakt kan du uppdatera det med hjälp av knappen **Uppdatera**, som visas bredvid området Anslutning i den vänstra delen av rutan.

Mer information om uppdateringsalternativ finns i [Uppdatera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/refreshing_data.htm).

Mer information om uppdatering av dataextrakt finns i [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm).

## Datarutnät

Använd datarutnätet för att analysera fälten och de första raderna med data i Tableau-datakällan. Datarutnätet gör det möjligt att ändra semantiken i Tableau-datakällan, som att sortera eller dölja fält, byta namn på fält, skapa beräkningar och lägga till alias. Du kan visa data som är specifika för den valda tabellen när du arbetar i det logiska lagret.

Det fysiska lagret visar sammanslagna data från kopplingar och föreningar. För webbdatakopplingen och fil- och relationsbaserade datakällor i extraktionsläge visas extraktionsdata i rutnätet, inklusive beräkningar av endast extrakt.

- I det logiska lagret visas data för den valda tabellen.
- I det fysiska lagret ser du de sammanfogade data som baseras på kopplingarna och föreningarna.

Välja fält

Om du vill välja flera fält i rutnätet väljer du en kolumn och drar med musen för att markera fler kolumner.

Om du vill välja alla fält klickar du på området högst upp till vänster i rutnätet, som i det här exemplet.

![Ett diagram som visar att du ska klicka högst upp till vänster av rutnätet för att välja alla fält.](/tableau/current/sv-se/pro/desktop/sv-se/Img/environ_workspace_datasource_preview_click.png)

**Obs!** Rutnätet visas inte för kubdata (flerdimensionella data).

## Metadatarutnät

Metadatarutnätet visar fälten i datakällan som rader, vilket gör att du kan analysera semantiken och utföra uppgifter som att byta namn på fält eller dölja flera fält samtidigt. När det är anslutet till kuben eller data av typen Enbart extrakt visas metadatarutnätet som standard.