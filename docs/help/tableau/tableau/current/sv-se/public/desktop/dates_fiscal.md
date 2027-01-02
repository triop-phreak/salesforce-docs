---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51f2f65a1ee8e16b656b3ea24c9ea3e54157a225146a7b2d1722020745b16b8e
title: Räkenskapsdatum
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a287fe9a95b753566c26fe212544e28f8f47774ae0485c6820f4701ef169e6a3
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Räkenskapsdatum

I vissa situationer måste ett datumfält uttryckas enligt en organisations räkenskapsår. Kalenderår löper från 1 januari till 31 december, men en organisations räkenskapsår kan börja en annan månad. Till exempel kan ett företags räkenskapsår löpa från den 1 juni till den 31 maj. I sådana fall är det lämpligt att visa vissa datumvärden i en vy med hjälp av motsvarande räkenskapsdatum (räkenskapsår, räkenskapskvartal och räkenskapsvecka) snarare än deras motsvarande kalenderdatum.

Så här ställer du in räkenskapsårets startmånad för en datakälla:

1. Öppna dialogrutan Datumegenskaper genom att högerklicka (Ctrl-klicka på Mac) på datakällan i rutan Data.
2. Ställ in fältet Början på räkenskapsåret på lämplig månad.

För varje datumdimension ställer du in räkenskapsårets startmånad separat. I rutan Data högerklickar du på en datumdimension (Ctrl-klicka på Mac) och väljer Standardegenskaper > Början på räkenskapsåret.

Huruvida en viss nivå av en datumdimension påverkas av användningen av räkenskapskalendern beror på det specifika fallet.

<table class="table--plain"><thead><tr><th>Datumnivå</th><th>Vid konvertering till räkenskapsdatum</th></tr></thead><tbody><tr><td>År</td><td>Räkenskapsåret. Om till exempel <span class="uicontrol">Början på räkenskapsåret</span> ställs in på april visas årtalet för datumet 1 juni 2004 som FY (räkenskapsår) 2005.</td></tr><tr><td>Kvartal</td><td><p>Med kvartal menas räkenskapskvartalet. Om till exempel <span class="uicontrol">Början på räkenskapsåret</span> ställs in på april visas kvartalet för datumet 1 juni 2004 som Q1 (kvartal 1).</p></td></tr><tr><td>Månad</td><td>Beteendet är oförändrat. Kalendermånaden är samma som räkenskapsmånaden.</td></tr><tr><td>Dag</td><td>Beteendet är oförändrat. Kalenderdagen är samma som räkenskapsdagen.</td></tr><tr><td>Timme</td><td>Beteendet är oförändrat. Kalendertimmen är samma som räkenskapstimmen.</td></tr><tr><td>Minut</td><td>Beteendet är oförändrat. Kalenderminuten är samma som räkenskapsminuten.</td></tr><tr><td>Sekund</td><td>Beteendet är oförändrat. Kalendersekunden är samma som räkenskapssekunden.</td></tr><tr><td>Veckonummer</td><td><p>Med veckonummer menas räkenskapsveckonumret. Om till exempel <span class="uicontrol">Början på räkenskapsåret</span> ställs in på april visas veckonumret för datumet 1 juni 2004 som 1.</p></td></tr><tr><td>Veckodag</td><td>Beteendet är oförändrat. Kalenderdagen är samma som räkenskapsdagen.</td></tr><tr><td>MM/ÅÅÅÅ</td><td>Beteendet är oförändrat. Det här datumformatet visar alltid kalenderdatum, även när ett räkenskapsår har tilldelats.</td></tr><tr><td>M/D/Å</td><td>Det här datumformatet visar alltid kalenderdatum, även när ett räkenskapsår har tilldelats.</td></tr></tbody></table>

De enda datumnivåer som uttryckligen anger att räkenskapskalendern används är års- och kvartalsnivån. Räkenskapsår och räkenskapskvartal visas med prefixet FY för räkenskapsår. Det här gäller däremot inte för räkenskapsmånader eller räkenskapsveckonummer. De visas inte med någon särskild räkenskapsmärkning.

Beteckningar för räkenskapsår för en viss datumdimension tillämpas överallt där fältet förekommer i Tableau-arbetsboken. Räkenskapsdatum kan bara tillämpas på dimensioner i en relationell datakälla.

Formateringen med räkenskapsår tillämpas på alla datumformat som innehåller ett år eller ett år och ett kvartal. Om du tillämpar ett anpassat datumformat och bara använder platshållarna ”y” och ”q” läggs `FY` till framför varje årtal.

## Datumnivåer

När en datumdimension använder en räkenskapskalender återspeglas räkenskapskalendern bara av följande datumdelar och trunkeringar i vyn:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Datumdel eller trunkering</b></td><td><b>När en räkenskapskalender används</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumdelen år</td><td>Om <span class="uicontrol">Början på räkenskapsåret</span> är inställd på april visas årtalet för datumet 1 juni 2004 som FY (räkenskapsår) 2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumdelen kvartal</td><td>Om <span class="uicontrol">Början på räkenskapsåret</span> ställs in på april visas kvartalet för datumet 1 juni 2004 som Q1 (kvartal 1).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumdelen veckonummer</td><td>Om <span class="uicontrol">Början på räkenskapsåret</span> ställs in på april visas veckonumret för datumet 1 juni 2004 som 1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumtrunkering för år</td><td>Om <span class="uicontrol">Början på räkenskapsåret</span> ställs in på maj visas datumet 1 juni 2004 som 1 maj 2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Datumtrunkering för kvartal</td><td>Om <span class="uicontrol">Början på räkenskapsåret</span> ställs in på juli visas datumet 1 juni 2004 som 1 april 2004.</td></tr></tbody></table>