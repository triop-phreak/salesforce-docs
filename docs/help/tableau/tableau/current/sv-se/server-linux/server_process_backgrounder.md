---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0c00c0f19f189e38688a8c96c6282e404f9fd4bc54a4b676c8e345d9e4fa5ba
title: Tableau Server Backgrounder-processen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_backgrounder.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_backgrounder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: affc34a8b54d84d9f89905aa3e33568c89701628d84fcc5018780d2fbefda940
description: Understand the Tableau Server Backgrounder process that runs server jobs.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server Backgrounder-processen

Backgrounder-processen kör serverjobb inklusive extraktuppdateringar, prenumerationer, flödeskörningar och datadrivna aviseringar. Jobb initieras både från schemalagda uppgifter och när de startas manuellt med Kör nu, REST API eller tabcmd-kommandon.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Backgrounder</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Backgrounder  visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Backgrounder  finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>backgrounder</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer om en backgrounder-process är nere? Jobb på misslyckades backgrounder-processer testas om när backgrounder-processen återställts från felet. De flesta bakgrundsuppgifter schemaläggs att köras periodvis och samma bakgrundsuppgift kommer tas fram och utföras normalt vid nästa schemalagda tidpunkt av en fungerande backgrounder-process.

Misslyckade backgrounder-processer startar om automatiskt så länge datorn i övrigt är felfri och de misslyckade jobben testas igen.

Konfigurera en eller flera instanser att köras på flera noder i klustret för att göra backgrounder-processen högt tillgänglig.

## Hantera backgrounder-resurser

Som det nämnts tidigare i det här ämnet kör backgrounders serveruppgifter vilket kan vara resurskrävande. Det finns flera sätt du kan använda för att hantera de resurser som backgrounder kräver för att köra serveruppgifterna:

- Öka antalet instanser på en specifik nod: Backgrounder är enkeltrådig. Den kan endast starta ett jobb åt gången. Om du lägger till fler backgrounder-instanser på en nod kan det öka antalet jobb som kan köras parallellt på den noden, tänk dock på att varje jobb som startas också kan använda flera trådar. Du kan lägga till backgrounder-instanser upp till hälften antalet kärnor. När du beslutar var och hur många backgrounders du vill köra bör du tänka på att varje backgrounder-process som startas för ett jobb kan använda flera trådar så om du lägger till backgrounder-instanser kan det begränsa effektiviteten för varje process. Tänk även på hur andra serverprocesser kommer att påverka tillgänglig kapacitet för varje dator.
- Isolera backgrounder-processsen: Om du kör Tableau Server på ett kluster med flera noder så kan du dedikera en eller flera noder till att köra backgrounder. Mer information finns i [Rekommenderade baslinjekonfigurationer](https://help.tableau.com/current/server-linux/sv-se/server_baseline_config.htm).
- Nodroller: Du kan även separera typerna av jobb eller arbetsbelastningar som backgrounder på en nod utför. Du kan till exempel ha en nod som endast kör extraktuppdateringar. Mer information finns i [Hantera arbetsbelastning via nodroller](https://help.tableau.com/current/server-linux/sv-se/server_node_roles.htm).
- Begränsa användare från att köra jobb manuellt: För tillfället kan användare köra extraktuppdateringar, flödeskörningar och prenumerationer från webbgränssnittet, REST API och med tabcmd-kommandon och de kan köra dem när som helst på dagen. Det kan förbruka serverresurser under tidpunkter då din server är upptagen med andra aktiviteter. Från och med Tableau Server 2020.1 finns en ny Kör nu-inställning som låter serveradministratören välja om användare ska tillåtas köra jobb manuellt. Genom att inaktivera alternativet Kör nu får du bättre kontroll över hur backgrounders används och får lättare att förutsäga belastningen. Det gäller inte för och påverkar inte jobb som genereras för schemalagda uppgifter. Information om hur du konfigurerar den här inställningen finns i [Serverinställningar (allmänna och anpassade)](https://help.tableau.com/current/server-linux/sv-se/maintenance_set.htm).

## Relaterat innehåll

- [Förbättra prestandan för gruppsynkronisering](https://help.tableau.com/current/server-linux/sv-se/groups_globalsync.htm#Improvin)