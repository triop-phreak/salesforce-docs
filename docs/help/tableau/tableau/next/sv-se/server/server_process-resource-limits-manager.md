---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64375dea613ffabf34f1712bc3a1081461d9b4893dba938b9cf0cd6fea80e136
title: Resursgränshanteraren i Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f83c09a86bb9586467d1061e2de2ca2276da038713f43a1537881a00a167300d
description: Understand the Tableau Server Resource Limits Manager process.
---
[Hoppa till huvudinnehåll](#main-content)

# Resursgränshanteraren i Tableau Server

Det här alternativet introducerades i Tableau Server version 2022.1.

Resursgränshanteraren i Tableau Server spårar bakgrundsprocessorns resursförbrukning i förhållande till de inställda resursgränserna, för att säkerställa att resursgränserna används korrekt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för  Resource Limits Manager visas endast i TSM&nbsp;CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Loggar som skapats av  Resource Limits Manager  finns i <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code>.</p><ul><li>Konfigurationsloggarna ingår i bakgrundsportalens loggar.</li><li>Resursförbrukningsloggarna ingår i vizportal-loggarna.</li></ul><p>Mer information finns i <a href="https://help.tableau.com/v0.0/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</p></td></tr></tbody></table>

Resursgränshanteraren installeras automatiskt och som standard på den initiala noden på Tableau Server. Vi rekommenderar inte att du lägger till fler processer eller konfigurerar detta på ytterligare noder i Tableau Server.

Maximal minnesanvändning är satt till 512 MB.

**Vad händer när Resursgränshanteraren misslyckas?**

Jobben kommer att fortsätta att köras med de tillgängliga resurserna hos bakgrundsprocessorn, men resursgränserna kommer inte längre att tillämpas. Beteendet kommer att likna ett scenario där det inte finns några fastställda resursgränser.

Du kan se status med hjälp av tsm-kommandot - tsm status -v