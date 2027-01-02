---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ffbea16513fb811c5189f920bf0d6cd8ab1e2c26cf78cedca21bc9f486faa51
title: Flytta markeringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec8d25a20f7df106fa442a508b04bf5d3b86add23f1013e009f236d357c7d10d
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Flytta markeringar

I en vy med dubbla axlar som innehåller många markeringar kan vissa markeringar bli dolda bakom andra. Detta gör det svårt att se detaljer i vyn. Tableau tillhandahåller alternativet **Flytta markeringar** för att flytta valda markeringar framåt eller bakåt, beroende på vilken axel som väljs.

Högerklicka på en av axlarna och välj ett av följande alternativ för att flytta markeringar framåt eller bakåt:

- Flytta markeringar framåt
- Flytta markeringar bakåt

### Exempel – flytta markeringar framåt

I det här exemplet antas att du har en vy som använder markeringstypen Cirkel på en dubbelaxel och visar avdelningens Försäljning och Vinst för varje Kategori.

Formen på varje markering representerar Försäljning och Vinst medan Kategori är kodad med en Färg. Den högra axeln representerar markeringen Försäljning medan den vänstra representerar markeringen Vinst.

Eftersom markeringen Vinst ligger framför är det svårt att se markeringen Försäljning i kategorin Kontorsmaterial.

Gör följande för att flytta markeringarna Försäljning till framför markeringarna Vinst:

1. Högerklicka på axeln Försäljning.
2. Välj Flytta markeringar framåt från snabbmenyn.
    
    ![En snabbmeny för axeln med alternativet Flytta markeringar framåt valt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/movemarks_front.png)
    
    Att flytta markering Försäljning framåt låter dig se att gummiband är under 100 000 USD i försäljning, medan de var nästan osynliga tidigare.
    
    ![Ett punktdiagram och ett bubbeldiagram som visar vinst- och försäljningsdata, kategoriserade efter produkter och underprodukter. En textruta som uppmärksammar de specifika siffrorna för kontorsmaterial.](/tableau/next/sv-se/pro/desktop/sv-se/Img/movemarks_front2.png)