---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2934d93391ff5914b092a87dc15adc1236f12e5c23b74e0cdf0f032e813107a8
title: Underhåll i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaae84e387f64a17c8f980043c9a9f120a78a20a060a77a4e16a07d66723587e
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Hoppa till huvudinnehåll](#main-content)

# Underhåll i Tableau

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

I takt med att användningen av analys ökar i hela organisationen blir Tableau avgörande för datadrivna affärsbeslut. Regelbundna underhållsaktiviteter håller din Tableau-installation i toppskick. Övervakning av data blir drivkraften bakom många underhållsbeslut.

Du realiserar processer för förändringshantering och stödjer den ökade användningen av analys, inklusive prestandajustering, belastningstestning och kapacitetsplanering för Tableau Server. För både Tableau Server och Tableau Cloud behöver uppgraderingar planeras och genomföras parallellt med planer för kommunikation, utbildning och support för att gå över till en ny version av Tableau.

## Tableau Server

Tableau Server-administratörer kontrollerar serverns status, analyserar och övervakar serveraktivitet, hanterar schemalagda aktiviteter och utför andra underhållsaktiviteter. Underhållsaktiviteter för Tableau Server finns i tabellen nedan:

<table class="table--plain"><thead><tr><th><p>Uppgift</p></th><th><p>Beskrivning</p></th><th><p>Med</p></th><th><p>Frekvens</p></th></tr></thead><tbody><tr><td><p>Active Directory-synkronisering</p></td><td><p>Synkroniserar Active Directory-grupper</p></td><td><p>Inställningar för Tableau Server</p></td><td><p>Dagligen</p></td></tr><tr><td><p>Säkerhetskopiera produktionsmiljön</p></td><td><p>Skapar en kopia av innehåll och inställningar på en plats utanför Tableau Server-klustret, som sparas under de senaste sju dagarna</p></td><td><p>TSM-kommandoradsgränssnitt</p></td><td><p>Dagligen</p></td></tr><tr><td><p>Återställa produktion till testmiljö</p></td><td><p>Sätter testmiljön i produktionsmiljöns nuvarande tillstånd</p></td><td><p>TSM-kommandoradsgränssnitt</p></td><td><p>Testning av en uppgradering eller deltagande i ett betaprogram före belastningstestning</p></td></tr><tr><td><p>Databasunderhåll/</p><p>rensning av loggfiler</p></td><td><p>Ta bort och arkivera Tableau Servers loggfiler, temporära filer och rader från tabellen http_requests i Tableau Servers PostgreSQL-databas</p></td><td><p>TSM-kommandoradsgränssnitt</p></td><td><p>Månadsvis</p><p>&nbsp;</p></td></tr><tr><td><p>Belastningstest/<br>Kapacitetsplanering</p></td><td><p>Förstå Tableau Servers kapacitet med avseende på din miljö, data, arbetsbelastning och användningsprofil</p></td><td><p>TabJolt (endast Windows)</p></td><td><p>Kvartalsvis</p></td></tr><tr><td><p>Resurshantering</p></td><td><p>Arkivera inaktuellt innehåll som inte har använts på 180 dagar</p></td><td><p>Adminvy</p></td><td><p>Två till fyra gånger per år före uppgradering</p></td></tr><tr><td><p>Uppgraderingar</p></td><td><p>Process för att utvärdera nya versioner och planera/genomföra uppgraderingen</p></td><td><p>TSM-kommandoradsgränssnitt</p></td><td><p>Överenskommen periodicitet mellan sponsorer och projektteam</p></td></tr></tbody></table>

## Tableau Cloud

En av fördelarna med Tableau Cloud är att den underhålls av Tableau eftersom det är en SaaS-analysplattform. Därför behövs minimala underhållsaktiviteter:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Uppgift</p></th><th><p>Beskrivning</p></th><th><p>Med</p></th><th><p>Frekvens</p></th></tr></thead><tbody><tr><td><p>Hantering av inaktuellt innehåll</p></td><td><p>Arkivera inaktuellt innehåll som inte har använts på 180 dagar</p></td><td><p>Adminvy</p></td><td><p>Två till fyra gånger per år</p></td></tr><tr><td><p>Klientuppdateringar</p></td><td><p>Process för att utvärdera nya versioner och planera/genomföra klientuppgraderingen</p></td><td><p>Klienttester</p></td><td><p>Enligt tidsplan för utgivning</p></td></tr></tbody></table>

## Andra artiklar i det här avsnittet