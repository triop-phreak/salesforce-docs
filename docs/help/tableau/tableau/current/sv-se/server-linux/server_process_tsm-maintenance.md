---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4d2e4c10bdd0581a485f893cf42b3b4469f3f4303cb8845398cb27a0d517da8
title: TSM-underhållstjänster för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f25a1e70982948373744d6ce6ac00c49c586ba93b30bcf71451b8752d0284a8a
description: Understand the Tableau Server TSM Maintenance Services.
---
[Hoppa till huvudinnehåll](#main-content)

# TSM-underhållstjänster för Tableau Server

Det finns tre TSM-underhållstjänster som finns installerade på varje nod i klustret: Databasunderhåll, Säkerhetskopiering/återställning och import/export av webbplats.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processer</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore, och Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för TSM&nbsp;underhållstjänster visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av  Service Manager processen finns i<code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, i <code>databasemaintenance</code>, <code>backuprestore</code> och <code>siteimportexport </code>-katalogerna. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Tjänsterna förblir stoppade såvida inte administratören initierar en specifik underhållsuppgift som kräver dem. Tjänsterna kräver inte någon ytterligare konfiguration för hög tillgänglighet. Tjänsterna används bara för underhållsuppgifter som säkerhetskopiering och återställning och bör inte påverka funktionen hos Tableau Server för slutanvändarna.