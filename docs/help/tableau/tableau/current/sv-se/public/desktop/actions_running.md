---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b7982f78205b3b553adab127dc9fe2c8b081097d6ac53d325d5880d81d1bddf
title: Köra åtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 007d73725b9c9b04150f22d09b4e16a237cd56b9eef27f8b9176ac4747399d5b
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Köra åtgärder

Beroende på hur åtgärden skapats kan du köra en åtgärd med en av följande tre metoder:

- Hovra – Håll pekaren över en markering i vyn för att köra åtgärden. Det här alternativet fungerar bra med framhävnings- och filteråtgärder på instrumentpaneler.
- Välj – Klicka på en markering i vyn för att köra åtgärden. Det här alternativet fungerar bra med alla sorters åtgärder.
- Meny – I Tableau Desktop högerklickar du (Ctrl-klickar på Mac) på en vald markering i vyn och väljer därefter ett alternativ i snabbmenyn. I Tableau Server eller Tableau Cloud vänsterklickar du (klickar på Mac) på en vald markering i vyn för att få upp snabbmenyn. Det här alternativet fungerar bra med filter- och URL-åtgärder.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Hovra</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Välj</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Meny</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/actions2.png" style="text-align: center;" alt="Ett punktdiagram med två kluster av punkter."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/actions4.png" style="text-align: center;" alt="Ett punktdiagram med två kluster av punkter och en markör som väljer en markering."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/actions1.png" style="text-align: center;" alt="Ett verktygstips med produktnamn, sändningstyp, vinst och kvalitet."></td></tr></tbody></table>

Länkar är inte alltid synliga för varje arbetsblad och markering. Eftersom länkar mappas till specifika fält i datakällan, kommer länkar endast att vara tillgängliga för de arbetsblad som använder de mappade fälten. Om du till exempel lägger till en hyperlänk som använder sig av både latitud och longitud som parametrar i länken så kommer den endast att vara tillgänglig för arbetsblad som använder latitud och longitud i vyn. Dessutom är länken endast tillgänglig för markeringar och sidhuvuden som innehåller relevanta värden.