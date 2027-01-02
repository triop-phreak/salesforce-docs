---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15bfe1090d9ef0b79ab2d211b84763b51a4c2d39fa83c1f40bb081455194708d
title: Anpassa hur användare interagerar med din karta
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20e12750497a9cb7921f990e802e17f2705ed7ef87c0f43d1cf3ed59e5f9d4ec
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Anpassa hur användare interagerar med din karta

När du skapar en kartvy finns det flera förvalda sätt att utforska och interagera med vyn. Du kan zooma in och ut ur vyn, panorera, välja markeringar och till och med söka efter platser i hela världen med kartsökning.

Ibland vill du dock begränsa några av de sätt som din publik kan interagera med din karta på.

Du kan anpassa hur din publik interagerar med din vy på följande sätt med dialogrutan Kartalternativ.

## Visa kartans skala

Du kan visa en skala på din karta så att din publik kan förstå avstånden mellan dina datapunkter. Den här skalan visas i det nedre högra hörnet i vyn och uppdateras när du zoomar in och ut ur kartan.

**Obs**! Ingen kartskala visas på icke-Web Mercator-projektioner, såsom en WMS som använder Plate Carrée.

Så här visar du en kartskala på din karta:

1. Välj Karta > Kartalternativ.
2. Välj Visa kartskala i dialogrutan Kartalternativ som visas i vyn.
3. Klicka på listrutan under Enheter och välj de mätvärdesenheter du vill ha.

- Om du vill att skalan ska visa mätvärden i meter och kilometer väljer du Metrisk.
- Om du vill att skalan ska visa mätvärden i feet och miles väljer du Amerikansk.
- Om du vill att måttenheterna ska bestämmas av arbetsbokens språkzon väljer du Automatiskt.
    
    **Obs!** Den här inställningen bestämmer också de enheter som radialverktyget använder för att mäta avstånd. Mer information finns i [Ändra måttenheter](https://help.tableau.com/current/public/desktop/sv-se/maps_measure_distance.htm#units) i ämnet Mäta avstånd mellan datapunkter och platser i en kartvy.

## Dölj kartsökning

Du kan dölja kartsökningsikonen så att din publik inte kan söka efter platser i din kartvy.

Så här döljer du kartsökningsikonen:

1. Välj Karta > Kartalternativ.
2. Avmarkera Visa kartsökning i dialogrutan Kartalternativ som visas i vyn.

**Obs!** När du döljer kartsökningsikonen döljer du också knappen hitta mig för vyer som publiceras på webben. Mer information om knappen hitta mig finns i [Utforska data i kartor](https://help.tableau.com/current/public/desktop/sv-se/maps_explore.htm).

## Dölj visningsverktygsfältet

Du kan dölja visningsverktygsfältet i en kartvy så att din publik inte kan låsa kartan på plats eller zooma kartan till alla dina data.

Så här döljer du visningsverktygsfältet:

1. Välj Karta > Kartalternativ.
2. Avmarkera Visa visningsverktygsfält i dialogrutan Kartalternativ som visas i vyn.

**Obs!** När du döljer visningsverktygsfältet kan du fortfarande använda kortkommandon för att zooma in och ut ur vyn, panorera och välja markeringar. Mer information finns i [Genvägar för att välja och navigera i markeringar](https://help.tableau.com/current/public/desktop/sv-se/shortcut.htm#Shortcuts_marks).

## Stäng av panorering och zoomning

Du kan stänga av panorering och zoomning i din kartvy samt i bakgrundsbilder så att din publik inte kan panorera eller zooma in eller ut ur vyn.

Så här stänger du av panorering och zoomning:

1. Välj Karta > Kartalternativ.
2. Avmarkera Tillåt panorering och zoomning i dialogrutan Kartalternativ som visas i vyn.

När du stänger av panorering och zoomning tas panoreringsverktyget och alla zoomkontroller bort från visningsverktygsfältet och rektangulärverktyget blir standardverktyget. Kortkommandon för att zooma in och ut ur vyn eller panorera fungerar inte längre. Om kartsökningsikonen inte är dold kan du fortfarande navigera i vyn genom att söka efter platser med kartsökrutan.

## Se även:

[Sök efter platser på kartan](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsearch.htm)

[Vyerna Zooma och panorera, och Välj markeringar](https://help.tableau.com/current/public/desktop/sv-se/inspectdata_pan_zoom.htm)