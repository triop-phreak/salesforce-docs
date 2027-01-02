---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6f6139ba363836e803527aab97250f37ae18a4c4cc6abb961d6eeb8c031e4e0
title: Framhävningsåtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84ee8dc3372decd97faa9751efdede3f2973269e1757caacfe18124b044aecbb
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Framhävningsåtgärder

Med framhävningsåtgärder kan du fästa uppmärksamheten på intressanta markeringar genom att färglägga specifika markeringar och tona ned alla andra. Du kan framhäva markeringar i vyn med olika verktyg. Du kan t.ex. Manuellt välja de markeringar som du vill framhäva, använda förklaringen för att välja relaterade markeringar eller använda framhävningsverktyget för att söka efter markeringar i sitt sammanhang eller skapa en avancerad markeringsåtgärd.

I följande tabell beskrivs de olika metoder du kan använda för att markera i en vy, på en instrumentpanel eller i en berättelse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Framhävningsmetod</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fördelar</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">När du kan använda detta</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/sv-se/inspectdata_pan_zoom.htm#Select" class="xref">Välja markeringar</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Välj manuellt en grupp markeringar som ska framhävas i en vy.</li><li><p>Ditt urval sparas med arbetsboken.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>När du manuellt vill framhäva ett urval markeringar och tona ned alla andra.</li><li><p>Fungerar bra för små domäner och vyer med små datamängder.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Förklaringar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Stöder envägs- och tvåvägsframhävande.</li><li><p>Framhäv med färg, storlek eller form.</p></li><li><p>Du kan inaktivera eller aktivera framhävningsåtgärden för arbetsboken eller bladen från verktygsfältet.</p></li><li><p>Urvalet sparas med arbetsboken och kan inkluderas på instrumentpaneler, i berättelser och i samband med publicering.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>När du vill fokusera på utvalda medlemmar i en vy och tona ned alla andra.</li><li><p>När du vill framhäva enbart med hjälp av förklaringen eller förklaringen och vyn.</p></li><li><p>Fungerar bra för små domäner och vyer med små datamängder.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Framhävningsverktyg</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Sök efter datapunkter i en vy med hjälp av nyckelord eller välj från en listruta.</li><li><p>Framhäv markeringar samtidigt som du upprätthåller kontexten för de övriga datapunkterna.</p></li><li><p>Värdena uppdateras automatiskt när underliggande data uppdateras.</p></li><li><p>De framhävningsverktyg som lagts till i arbetsblad visas även på instrumentpaneler och i berättelser.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>När du vill framhäva en markering eller grupp av markeringar för ett diskret fält som ingår i vyn.</li><li><p>När du vill göra ad hoc-jämförelser med omedelbar markering.</p></li><li><p>Fungerar väl med stora domäner och stora datamängder.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Åtgärder (endast <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Framhäv data baserat på kriterier som du definierat.</li><li><p>Specificera de käll- och målblad som markeringsåtgärden ska tillämpas på.</p></li><li><p>Specificera de fält som ska användas för framhävande.</p></li><li><p>Du kan specificera olika typer av åtgärder som ska köras vid samma klickning (t.ex. filtrering och framhävande).</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>När du vill bygga in interaktiv forskning i en instrumentpanel.</li><li><p>När du vill framhäva datapunkter på en instrumentpanel med hjälp av specifika fält.</p></li></ul></td></tr></tbody></table>

## Andra artiklar i det här avsnittet