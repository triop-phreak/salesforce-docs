---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9a831de52e05dfa57ce5401e36b9559e37f4e06965f40edc9164bee4b710fcc
title: Anpassade datum
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa0b96f19eeb4ff8cb24ac1088c6f267e88526d8f4e600e8ec61bc580be7f34e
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
    
    ![Ett gränssnitt för att skapa ett anpassat datumfilter, med alternativ för visning per kvartal.](/tableau/next/sv-se/public/desktop/sv-se/Img/customdate1.png)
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

![Ett linjediagram över försäljningstrender från den 4 januari 2011 till den 2 februari 2011.](/tableau/next/sv-se/public/desktop/sv-se/Img/month_day_year.png)