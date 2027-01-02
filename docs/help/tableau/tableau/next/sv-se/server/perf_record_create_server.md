---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3e27ceb8f86bb72458ac76f92ff495492819f4da5d3f0dd410c5d65d3be2bf8
title: Skapa en prestandaregistrering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/perf_record_create_server.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed274aeebb970f8b4678fbd775cc508e703218004289696b90371bbd92a82652
description: Enable and create a performance recording for a view on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en prestandaregistrering

Funktionen Prestandaregistrering i Tableau registrerar prestandainformation om viktiga händelser när du interagerar med en arbetsbok. Sedan kan du visa prestandastatistik i en arbetsbok som skapas automatiskt i Tableau samt analysera och felsöka olika händelser som påverkar prestanda:

- Frågekörning
- Kompilera en fråga
- Geokodning
- Anslutningar till datakällor
- Layoutberäkningar
- Extraktgenerering
- Kombinera data
- Serveråtergivning (endast Tableau Server)

Tableau-supporten kan be dig skapa en arbetsbok för prestanda när de arbetar med dig för att lösa prestandaproblem.

Letar du efter Tableau Server i Linux? Läs mer i [Skapa en prestandaregistrering](https://help.tableau.com/current/server-linux/sv-se/perf_record_create_server.htm "Öppnar avsnittet på en ny webbläsarflik").

## Aktivera prestandaregistrering för en plats

Som standard är prestandaregistrering inte aktiverat för en plats. En serveradministratör kan aktivera prestandaregistrering på platsbasis.

1. Gå till den plats där du vill aktivera prestandaregistrering.
2. Välj Inställningar:
    
    ![Sidan Mätvärden för arbetsbokprestanda.](/tableau/next/sv-se/server/sv-se/Img/server-workbook-perf-metrics-settings.png)
3. Under Mätvärden för arbetsbokprestanda väljer du Registrera mätvärden för arbetsbokprestanda.
4. Välj Spara.

## Starta en prestandaregistrering för en vy

1. Öppna den vy du vill registrera prestanda för.
    
    När du öppnar en vy lägger Tableau Server till ”:iid=<_n_\>” efter URL:n. Det här är ett sessions-ID. Exempel:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Skriv in `:record_performance=yes&` i slutet på vyns URL omedelbart innan sessions-ID. Exempel:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Välj **Uppdatera** i verktygsfältet.
4. Läs in vyn.

## Visa en prestandaregistrering

En ny ikon visas i menyraden medan en prestandaregistrering pågår:

![](/tableau/next/sv-se/server/sv-se/Img/server_perf_recording.png)

Använd den för att visa en prestandaregistrering:

1. Klicka på ikonen för att visa data för prestandaregistrering för att öppna en prestandaarbetsbok. Det är en minutfärsk ögonblicksbild av prestandadata. Du kan fortsätta att ta ytterligare ögonblicksbilder medan du fortsätter arbeta med vyn, prestandadata är kumulativa.
2. Gå till en annan sida eller ta bort `:record_performance=yes` från URL:n för att stoppa registrering.

## Använda en prestandaregistrering

Mer information om hur du tolkar en prestandaregistrering finns i [Tolka en prestandaregistrering](https://help.tableau.com/v0.0/server/sv-se/perf_record_interpret_server.htm).