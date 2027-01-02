---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c7f9b244f116d2087e8176c7a4d88dffb9b313744050b2bd579a05ade6ae40f
title: Formatera fält och fältetiketter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66e8192bd99c04be8f68cac84ad3e7d9f22db9ca33cd55e287d2c48cfc5784f0
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Formatera fält och fältetiketter

Du kan formatera ett specifikt fält i en vy, såväl som individuella fältetiketter. När formateringen utförs på det här sättet, begränsas formateringsändringarna till endast där fältet visas i vyn eller endast en enskild etikett.

## Formatera ett fält

I vyn nedan har fältet Month(Order Date) formaterats så att rubrikerna använder teckensnittet Tableau Semibold, i blått. Observera att rubrikvärdena längs vinstaxeln inte påverkas.

![En färgväljarmeny med ett blått färgalternativ valt för ett fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/field1.png)

**Så formaterar du ett specifikt fält:**

1. Högerklicka (kontrollklicka på Mac) på fältet och välj Formatera.
    
    ![En listrutemeny med alternativ för att formatera ett fält på hyllan Rader.](/tableau/current/sv-se/public/desktop/sv-se/Img/field2.png)
    
    Rutan Format öppnar sina inställningar för det valda fältet.
2. Gör dina ändringar i rutan Format.
    
    För diskreta fält såsom Region eller Kundnamn, kan du ange egenskaper gällande teckensnitt och justeringar för områdena rubrik och ruta. För kontinuerliga fält, såsom Vinst eller Försäljning, kan du formatera teckensnittets egenskaper för rutan och axeln samt nummer- och markeringsfärger. Se [Redigera axlar](https://help.tableau.com/current/public/desktop/sv-se/formatting_editaxes.htm) för mer information om andra axelalternativ. Vyn uppdateras när ändringar utförs vilket innebär att du snabbt kan se de färger och format som fungerar med din vy.

## Formatera en fältetikett

Fältetiketter är rad- och kolumnrubriker som anger de datafält som används för att skapa en vy. Som standard visar Tableau fältetiketter men du kan välja att dölja dem. När fältetiketter visas dyker de upp de i tre olika delar av vyn: rader, kolumner och hörnet. Vyn nedan visar ett exempel på alla dessa typer av fältetiketter.

![Fältetiketterna Kategori och Region/orderdatum markerade i en visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/field_label1.png)

Du kan formatera teckensnitt, skuggning, justering och avgränsare för alla dessa typer av fältetiketter.

**Så formaterar du en specifik fältetikett:**

1. Högerklicka (kontroll-klicka på Mac) på fältetiketten i vyn och välj Formatera.
2. I rutan Format kan du ange inställningarna för teckensnitt, skuggning och justering av fältetiketter.

**Obs!** När du har flera dimensioner på hyllan Rader eller hyllan Kolumner visas fältetiketterna bredvid varandra i tabellen. Varje fältetikett separeras från de andra med ett snedstreck. Ange en annan avgränsare i rutan Format.