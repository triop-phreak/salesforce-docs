---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39b73cc23114d57fb1434075eee533ed5dccfd39d2e27f4a90bb546ac8ac98c7
title: Anpassade datum
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab05637728caa7e9273ac52606dfedf6adaf48fb0813cb8360058e6b819229fc
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Anpassade datum

Anpassade datum är användbara om du alltid använder ett datum vid en specifik nivå, eller om du vill skapa beräkningar som grundas på ett klassat eller trunkerat datum.

Du kan skapa ett anpassat datum i rutan Data eller genom att ange en beräkning med funktionerna `DATEPART` eller `DATETRUNC`.

1. Högerklicka (kontroll-klicka på Mac) på ett datumfält i rutan Data och välj Skapa > Skapa anpassat datum.
2. Öppna listan Detalj och välj nivån du vill använda.
3. Ange om du vill att det anpassade datumet ska vara diskret (välj Datumdelar) eller kontinuerligt (välj Datumvärde).
    
    ![Ett gränssnitt för att skapa ett anpassat datumfilter, med alternativ för visning per kvartal.](/tableau/current/sv-se/public/desktop/sv-se/Img/customdate1.png)
4. Valfritt: ange ett anpassat namn för fältet.
5. Klicka på OK när du är klar.

Anpassade datum som har skapats på det här sättet visas som nya fält i rutan Data.

## Exempel: Formatera kolumnrubriker som dag, månad, år

I det här exemplet används datakällan Urval – Superstore.

1. Dra \[Orderdatum\] till Kolumner.
2. Dra Försäljning till Rader.
3. Högerklicka på \[Order Date\] på hyllan Kolumner och välj Mer > Anpassat.
4. I dialogrutan Anpassat datum väljer du Dag/månad/år från listrutan Detalj.

Vyn har nu kolumnrubrikerna i korrekt format:

![Ett linjediagram över försäljningstrender från den 4 januari 2011 till den 2 februari 2011.](/tableau/current/sv-se/public/desktop/sv-se/Img/month_day_year.png)