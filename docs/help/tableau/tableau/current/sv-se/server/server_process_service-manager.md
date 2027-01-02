---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f642dcf0a376e42516a7c7e00b525dda38bb4fef9cf07d76271a8a618c25411
title: Tableau Server Service Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d40b1022ce2706ff43ea9124252cc840fad09d1242845909d3beb9ef887088e3
description: Understand the Tableau Server Service Manager process.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server Service Manager

Servicehanteraren kontrollerar livscykeln för Tableau Servers affärsprocesser:

- Gateway
- Lagringsplats och klusterstyrenhet
- Fillagring
- Programtjänst
- SAML-tjänst
- Bakgrundsprocessor
- Dataserver
- VizQL-server
- Datamotor
- Cacheserver
- Sök och bläddra

Processen kommer att konfigureras automatiskt på varje nod i klustret under installationen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för processen  Service Manager visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Service Manager finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer när Servicehanteraren misslyckas med en process? Då kommer alla företagstjänster på den noden också att misslyckas. Beroende på vilka tjänster som körs på noden kan Tableau Server komma att köras i ett degraderat tillstånd.

Om hårdvaran är hel kommer Servicehanteraren att starta om automatiskt. Om Servicehanteraren inte startar på noden kan du försöka starta tjänsterna manuellt genom att köra följande kommando:

`sc start tabsvc_0`