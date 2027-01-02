---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a43c899e076faa1abe7e6eff923d7fd106923403194d0afff32cb413e3875af0
title: Ändra loggningsnivåer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/logs_debug_level.md
canonical_url: https://help.tableau.com/current/server/sv-se/logs_debug_level.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 606e1d855e2b00f36d9e466b6efa23b56b15543789421c394091126399d4fdb7
description: Change logging levels for Tableau Services Manager and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra loggningsnivåer

Som standard loggas händelser i Tableau Services Manager (TSM) och Tableau Server på **info**\-nivån. Du kan ändra standardinställningen om du behöver samla mer information (till exempel om du har kontakt med Tableaus support).

Som bästa praxis bör du inte öka loggningsnivåerna förutom när du felsöker ett problem, och enligt anvisningar från supporten. Du bör endast ändra loggningsnivå till ”debug” när du undersöker ett specifikt problem. Om du ändrar loggnivån kan det få följande effekter:

- Om du ökar loggnivån till `debug` eller `trace` ökar mängden information som loggas, vilket kan ha stor påverkan på prestandan. Återskapa problemet och återställ loggningsnivån till info.
- Mängden information på loggningsnivån `warn` och `error` är ofta för liten för att vara till någon hjälp för Tableaus support.

**Obs!** När du loggar på `DEBUG`\-nivån samlas fullständig miljöinformation in när Tableau startas. Det innebär att om du har känslig information i en miljövariabel kan den inkluderas i en logg. Loggning på standardnivån `INFO` samlar bara in säker miljöinformation.

## Loggningsnivåer

Loggningsnivåerna nedan visas baserat på mängden information som loggas, från minsta till största:

- off
- fatal
- error
- warn
- info (standardinställningen)
- debug
- trace

## Ändra loggningsnivåer

Ange loggningsnivåer för TSM- och Tableau Server-processer med hjälp av **tsm configuration set**\-konfigurationsnycklarna. Vilken nyckel du använder beror på vilken komponent i TSM eller Tableau Server som du vill ändra loggningsnivå för.

### Loggnivå för dynamisk konfiguration

I version 2020.2 introducerade vi dynamisk konfiguration. Funktionen har utökats i efterföljande versioner. Om du bara ändrar loggningsnivåer för en eller flera av dessa komponenter och du kör rätt version av Tableau, kan du ändra loggningsnivåerna utan att starta om Tableau Server.

Dessa loggningsnivåer stöder dynamisk konfiguration, från och med följande versioner:

- 2020.2 – TMS-tjänster (`tsm.log.level`) och kontrollprogramtjänster (`tsm.controllerapp.log.level`).
- 2020.3 – bakgrundsprocess (`backgrounder.log.level`), klusterstyrenhet (`clustercontroller.log.level`), dataserver (`dataserver.log.level`), fillagring (`filestore.log.level`), egenskaper för datakälla (`tdsservice.log.level`) och VizQL-server (`vizqlserver.log.level`).
- 2020.4 – introducerar interaktiv mikrotjänstbehållare (`tomcatcontainer.log.level`) och programserver (`vizportal.log.level`).

## Konfigurationsnycklar för att ändra loggningsnivåer

Den här tabellen innehåller både dynamiskt konfigurerbara nycklar och nycklar som inte stöder dynamisk konfiguration.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Konfigurationsnyckel</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Sökväg till berörda loggar</b><p>(sökvägen börjar med <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.log.level</code></p><p>Ändrar TSM-loggningsnivåer för: activationservice, appzookeeper, backuprestore, clientfileservice, licenseservice, tabadminagent, tabadmincontroller och tabsvc</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>exempel:<code> \clientfileservice\clientservice_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.controlapp.log.level</code></p><p>Ändrar TSM-loggningsnivåer för:&nbsp;kontrollprogram</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\control_&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>exempel:<code> \clientfileservice\control_clientservice_node1-0.log</code></p><p><code> \filestore\control_filestore_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code> &lt;process&gt;.native_api.log.level</code></p><p>Giltiga processnamn är backgrounder, vizportal, vizqlserver och dataserver</p><p><strong>Obs!</strong>&nbsp;De kan inte konfigureras dynamiskt.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.txt</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>backgrounder.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;bakgrundsprocess</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\backgrounder\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>clustercontroller.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;klusterstyrenhet</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\clustercontroller\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>dataserver.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;dataserver</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\dataserver\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>filestore.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;fillagring</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\filestore\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;gatewaykontrollprocesser</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.httpd.loglevel</code></p><p><strong>Obs!</strong>&nbsp;Implementerades i version 2021.3.0</p><p>Ändrar loggningsnivåer för: gateway</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>hyper.log.level</code></p><p>Ändrar loggningsnivåer för: Hyper</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\hyper\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tdsservice.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;tjänsten Egenskaper för datakälla</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tdsservice\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tomcatcontainer.log.level</code></p><p>Ändrar loggningsnivåer för mikrotjänstbehållare i:&nbsp;interaktiv mikrotjänstbehållare och icke-interaktiv mikrotjänstbehållare</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tomcatcontainer\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizportal.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;dataserver</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizportal\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizqlserver.log.level</code></p><p>Ändrar loggningsnivåer för:&nbsp;VizQL&nbsp;Server</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.log</code></p></td></tr></tbody></table>

Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm).

Om du bara ändrar dynamiskt konfigurerbara loggningsnivåer behöver du inte stoppa och starta servern (mer information finns i  [Loggnivå för dynamisk konfiguration](#DynamicLogLevel) ovan). Om du ändrar andra loggningsnivåer kan du behöva stoppa Tableau Server innan du ändrar loggningsnivåerna och starta om servern efteråt. Om så är fallet tillfrågas du om detta.

I en Tableau Server-installation med flera noder anger du loggningsnivåerna från den första noden.

Så här ändrar du loggningsnivån:

1. (Valfritt för dynamiskt konfigurerbara loggningsnivåer i 2020.2.0 och senare.) Stoppa Tableau Server genom att öppna en kommandotolk och skriva:
    
    `tsm stop`
2. Ange loggningsnivån genom att skriva `tsm configuration set -k <config.key> -v <config_value>`
    
    där `<config.key>` är en av nycklarna i tabellen ovan och `<config_value>` är en giltig loggningsnivå.
    
    Exempel:
    
    - tsm configuration set -k backgrounder.native\_api.log.level -v debug
    - tsm configuration set -k tsm.log.level -v debug
    - tsm configuration set -k tsm.controlapp.log.level -v debug
3. Tillämpa väntande ändringar genom att köra kommandot `tsm pending-changes apply`.
4. (Valfritt, endast om servern stoppats.) Starta Tableau Server genom att köra följande kommando:
    
    `tsm start`

## Återställa loggningsnivåer

När du har återskapat problemet och samlat in information om det återställer du loggningsnivåerna för att undvika fortsatt prestandapåverkan och förhindra att extra diskutrymme tas upp.

I Tableau Server 2026.2 och senare kan du visa och återställa alla tjänstloggningsnivåer till standardvärdena med `tsm maintenance log-levels`\-kommandon. Mer information finns i [tsm maintenance](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm).

- Om du vill visa alla loggnivåkonfigurationer innan du återställer kör du:
    
    `tsm maintenance log-levels list`
- Om du vill ange standardvärden för alla loggnivåkonfigurationer kör du:
    
    `tsm maintenance log-levels reset`

För tidigare versioner av Tableau Server, eller om du vill återställa specifika nycklar, kör du kommandot `tsm configuration set` med alternativet `-d`.

Exempel:

- tsm configuration set -k backgrounder.native\_api.log.level -d
- tsm configuration set -k tsm.log.level -d

Du måste använda väntande ändringar när du har återställt loggnivåerna. Om du återställer loggnivåer för Tableau Server-processer kontrollerar du listan över väntande ändringar. Om uppdateringen kräver omstart stoppar du servern, använder ändringarna och startar den sedan igen.