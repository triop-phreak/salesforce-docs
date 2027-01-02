---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80bbddc216f6045b57808c0f4d9b8319678fcd99e3fb58e340c097b2a179dffe
title: Tableau Server VizQL Data Service
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fded2468b55a8529486ff9ca2761cda25f87ab2985badf3019061cc37659cd6
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server VizQL Data Service

VizQL Data Service (VDS) är ett API för åtkomst till publicerade datakällor i Tableau genom programstyrda frågor snarare än visualiseringar.

Genom att konfigurera en eller flera VizQL Data Service-processer så att de körs på flera noder i klustret kan VizQL Data Service göras så tillgänglig som möjligt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen VizQL Data Service visas på statussidan, såvida inte tjänsten har inaktiverats. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen VizQL Data Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer om en VizQL Data Service-process misslyckas? Frågor som körs genom VizQL Data Service-processen kommer att misslyckas, vilket resulterar i att alla programstyrda frågor förlorar direktåtkomst till publicerade datakällor i kundprogram, automatiserar arbetsflöden osv. Tableau Server-användargränssnittet och visualiseringsskapandet är inte beroende av VizQL Data Service för att fungera.

Standardprocessen för VizQL Data Service som körs på en nod är en. Hög tillgänglighet kräver konfigurering av redundanta VizQL Data Service- och VizData Service-instanser. Om flera VizQL Data Service-processer körs så resulterar fel i en enda process i att eventuella frågor misslyckas och att frågeresultat från tiden för felet går förlorade. Alla framtida begäranden routas till de andra fungerande VizQL Data Service-processerna i Tableau Data klustret.