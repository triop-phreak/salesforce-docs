---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc5cd08d7dcca07789e295a1f4c5fb7170814d6786e39d1866d01794bb6fbb0c
title: Resursgränshanteraren i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd4a4778b9c357948b784ab2aa27dddd4859485ba28aa52bf51603a6e1b6415a
description: Understand the Tableau Server Resource Limits Manager process.
---
[Hoppa till huvudinnehåll](#main-content)

# Resursgränshanteraren i Tableau Server

Det här alternativet introducerades i Tableau Server version 2022.1.

Resursgränshanteraren i Tableau Server spårar bakgrundsprocessorns resursförbrukning i förhållande till de inställda resursgränserna, för att säkerställa att resursgränserna används korrekt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för  Resource Limits Manager visas endast i TSM&nbsp;CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Loggar som skapats av  Content Exploration Service finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Konfigurationsloggarna ingår i bakgrundsprocessorns loggar</li><li>Resursförbrukningsloggarna ingår i vizportal-loggarna.</li></ul><p>Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</p></td></tr></tbody></table>

Resursgränshanteraren installeras automatiskt och som standard på den initiala noden på Tableau Server. Vi rekommenderar inte att du lägger till fler processer eller konfigurerar detta på ytterligare noder i Tableau Server.

Maximal minnesanvändning är satt till 512 MB.

**Vad händer när Resursgränshanteraren misslyckas?**

Jobben kommer att fortsätta att köras med de tillgängliga resurserna hos bakgrundsprocessorn, men resursgränserna kommer inte längre att tillämpas. Beteendet kommer att likna ett scenario där det inte finns några fastställda resursgränser.

Du kan se status med hjälp av tsm-kommandot - tsm status -v