---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e208b1f9fd02bb06dccfbf684591127fc771de7fb36c55526ed6dd85e8a2b4fa
title: TSM-underhållstjänster för Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95daee4716fad41afa8cb13045e2414e5a61c21be7022b9705dae0a47dd28ca8
description: Understand the Tableau Server TSM Maintenance Services.
---
[Hoppa till huvudinnehåll](#main-content)

# TSM-underhållstjänster för Tableau Server

Det finns tre TSM-underhållstjänster som finns installerade på varje nod i klustret: Databasunderhåll, Säkerhetskopiering/återställning och import/export av webbplats.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processer</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore, och Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för TSM&nbsp;underhållstjänster visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av  Service Manager processen finns i<code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, i <code>databasemaintenance</code>, <code>backuprestore</code> och <code>siteimportexport </code>-katalogerna. Mer information finns i <a href="https://help.tableau.com/v0.0/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Tjänsterna förblir stoppade såvida inte administratören initierar en specifik underhållsuppgift som kräver dem. Tjänsterna kräver inte någon ytterligare konfiguration för hög tillgänglighet. Tjänsterna används bara för underhållsuppgifter som säkerhetskopiering och återställning och bör inte påverka funktionen hos Tableau Server för slutanvändarna.