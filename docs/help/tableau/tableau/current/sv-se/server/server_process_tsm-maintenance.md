---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c7f701b7eec3a53dbc00f3cfcbeb89a2c58d9b6aa9150b85434ef9283659e49
title: TSM-underhållstjänster för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 128bec5e7fbcacf2e5d4263d8a18ba40cc9562e02b9a58ae17e3b3022573fa64
description: Understand the Tableau Server TSM Maintenance Services.
---
[Hoppa till huvudinnehåll](#main-content)

# TSM-underhållstjänster för Tableau Server

Det finns tre TSM-underhållstjänster som finns installerade på varje nod i klustret: Databasunderhåll, Säkerhetskopiering/återställning och import/export av webbplats.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processer</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore, och Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för TSM&nbsp;underhållstjänster visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av de här processerna finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code>, i <code>databasemaintenance</code>, <code>backuprestore</code> och <code>siteimportexport </code>-katalogerna. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Tjänsterna förblir stoppade såvida inte administratören initierar en specifik underhållsuppgift som kräver dem. Tjänsterna kräver inte någon ytterligare konfiguration för hög tillgänglighet. Tjänsterna används bara för underhållsuppgifter som säkerhetskopiering och återställning och bör inte påverka funktionen hos Tableau Server för slutanvändarna.