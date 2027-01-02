---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b48bda61a6be322f2ad6e72d9036e9ec01d2ec65fbc89e76024781a374495fd
title: "Creators: Förbereda data på webben"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bbdac883e9497c0fb958b2fc31b52f113fcf549f9b263888e3b2a3ecced34a9
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Förbereda data på webben

När du har anslutit dina data med Tableau Cloud eller Tableau Server kan du ställa in datakällor och förbereda dina data för analys på sidan Datakälla.Du måste formatera dina data på ett sätt som godkänts av Tableau för att kunna skapa vyer eller utföra analyser, och förmedla rätt information till rätt personer.

I den här artikeln beskrivs förberedning av data via webbläsare med Tableau Cloud eller Tableau Server.Många av Tableaus funktioner för att förbereda data inför analys är desamma i webbläsaren som i Tableau Desktop, men om du vill veta mer om skillnaderna mellan dessa två kan du läsa [Funktionsjämförelse mellan webbredigering och Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/server_desktop_web_edit_differences.htm).

**Tänk på att uppdatera dina data**: Vid koppling till publicerade **platta filer** (Excel eller text) uppdateras dessa data även om de ändras.Data som finns på en **lokal server** och som publiceras på webben via Tableau Desktop återges som ett extrakt och uppdateras inte.Om du publiceras data via Tableau Desktop som måste hållas uppdaterade på webben kan du använda Tableau Bridge.Mer information om vad som krävs finns i [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm) och [Använda Bridge för att hålla data uppdaterade](https://help.tableau.com/current/pro/desktop/sv-se/qs_refresh_local_data.htm)

## Se vad som finns på sidan Datakälla

![Sidan Datakälla i Tableau Cloud.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_datasource.png)

Sidan Datakälla är uppdelad i fyra delar: 

### A: Vänster ruta

Här visas information om dataanslutningen.Här visas till exempel Excel-baserade data. I den vänstra rutan visas namnet på Excel-arbetsboken och dess kalkylark.För databaser visas server, databas eller schema och databastabellerna i den vänstra rutan.

### B: Arbetsyta

Det går att dra en eller flera tabeller till arbetsytan för att slå samman inför analys vid anslutning med de flesta relations- och filbaserade data.

Du kan även slå samman tabeller från en eller flera datakällor på arbetsytan.

### C: Datarutnät

Använd datarutnätet för att granska fälten eller ge dem nya namn, skapa beräkningar, förhandsgranska ändringar och mycket mer.

### D: Metadatarutnät

Använd knappen Metadatarutnät för att visa fälten i datakällan som rader.Med den här vyn är det lättare att få en överblick över strukturen.

## Konfigurera datakällor

När du har skapat datakopplingen går du till sidan Datakälla för att konfigurera datakällan och förbereda dina data för analys.Det finns många valfria konfigurationsinställningar som du kan göra innan du påbörjar analysen.Med konfigurationsinställningarna som du gör på sidan Datakälla skapas den datakälla som Tableau använder för att tolka och interagera med dina data.

[Planera datakällan](https://help.tableau.com/current/pro/desktop/sv-se/datasource_plan.htm)

[Relatera data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm)

[Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm)

[Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm)

[Förena dina data](https://help.tableau.com/current/pro/desktop/sv-se/union.htm)

[Konvertera ett fält till ett datumfält](https://help.tableau.com/current/pro/desktop/sv-se/data_dateparse.htm)

[Pivotera data från kolumner till rader](https://help.tableau.com/current/pro/desktop/sv-se/pivot.htm)

[Rensa data i Excel, CSV, PDF och Google Kalkylark med Datatolken](https://help.tableau.com/current/pro/desktop/sv-se/data_interpreter.htm)

### Redigera och sortera fälten i datarutnätet

Det går att ändra fälten i datarutnätet.Du kan byta namn på fälten, gruppera dem, skapa alias och beräknade fält, ändra datatyp och konvertera till ett mätvärde.

[Så här fungerar identifiering av fälttyper och namnoptimering](https://help.tableau.com/current/pro/desktop/sv-se/data_clean_adm.htm)

[Komma igång med beräkningar i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_create.htm)

[Konvertera ett fält till ett datumfält](https://help.tableau.com/current/pro/desktop/sv-se/data_dateparse.htm)

[Datatyper](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_datatypes.htm)

[Fälttyper: Dimensioner och mätvärden, Blå och Grön](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm)

## Hantera datakällor

[Redigera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/howto_connect.htm)

[Uppdatera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/refreshing_data.htm)

[Ersätta datakällor](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_replace.htm)

[Stänga datakällor](https://help.tableau.com/current/pro/desktop/sv-se/close_connection.htm)

[Spara datakällor](https://help.tableau.com/current/pro/desktop/sv-se/export_connection.htm)

[Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm)