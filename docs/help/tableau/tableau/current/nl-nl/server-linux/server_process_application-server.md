---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd471144cda007d1c92e84b3dbd2db1cabe5474f337b5623b4b1bfc356150972
title: Tableau Server - Toepassingsserver
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 524f20fe82d1b9ae1f6f15a26fab8afabbd6990285fc119be15e47ff63edf16c
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Toepassingsserver

De Toepassingsserver (VizPortal) verwerkt de webtoepassings- en REST API-aanroepen. Toepassingsserver ondersteunt ook bladeren en zoeken. Om een hoge beschikbaarheid van Toepassingsserver te garanderen, configureert u instanties op elk knooppunt in het Tableau Server-cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Application Server is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Application Server bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Toepassingsserver-proces mislukt? Aanvragen die door die instantie worden verwerkt, mislukken, maar daaropvolgende aanvragen worden doorgestuurd naar andere actieve Toepassingsserver-processen. Ervan uitgaande dat het knooppunt met de uitgevallen Toepassingsserver nog steeds actief is, zou het uitgevallen proces binnen enkele seconden automatisch opnieuw moeten worden opgestart.

## Problemen met Toepassingsserver oplossen

Vanaf versie 2024.2.0 kunnen beheerders ART-data (Activity and Resource Tracing) inschakelen om problemen met Toepassingsserver op te lossen. De verzamelde ART-data bieden gedetailleerd inzicht in het geheugen- en CPU-gebruik. Dit kan handig zijn als uw server problemen ondervindt waarbij [Server Resource Manager (SRM)](https://help.tableau.com/current/server-linux/nl-nl/perf_guidelines.htm#SRM) opnieuw wordt gestart vanwege verzadiging van het systeemeigen geheugen met Toepassingsserver (VizPortal).

**Belangrijk:** Wanneer u ART inschakelt, worden er extra vermeldingen naar de java- en cpp-logboeken van VizPortal geschreven. U mag ART niet ingeschakeld laten nadat u klaar bent met uw onderzoek. Zorg ervoor dat u ART uitschakelt om extra schijfruimtegebruik te voorkomen.

### ART inschakelen op Tableau Server

Schakel ART-data in:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende tsm-opdrachten uit:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

De logboeken van Toepassingsserver zijn standaard hier te vinden:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### ART uitschakelen

Schakel ART-data uit nadat u uw onderzoek hebt voltooid. Om ART uit te schakelen, voert u de volgende opdrachten uit bij een opdrachtprompt:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart