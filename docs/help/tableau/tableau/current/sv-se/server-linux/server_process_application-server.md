---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 252a337cd7134b1b2f4c099f02155614f5123fa96d2602946bdc662fbbb97fa9
title: Programserver för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aafa7d19dc33d332ff3c2bd9f3116eb0832f262e4e70227407efb48ddf06285c
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Hoppa till huvudinnehåll](#main-content)

# Programserver för Tableau Server

Programservern (VizPortal) hanterar anrop till webbprogram och REST API. Programservern har också stöd för bläddring och sökning. Försäkra dig om att programservern har hög tillgänglighet genom att konfigurera instanser på varje nod i Tableau Server-klustret.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Application Server visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Application Server finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer om en programserverprocess misslyckas? Begäranden som hanteras av den instansen misslyckas, men efterföljande begäranden dirigeras om till andra programserverprocesser. Förutsatt att noden som innehåller den felande programservern fortfarande är igång bör den misslyckade processen startas om automatiskt inom några sekunder.

## Felsöka problem med Application Server

Från och med version 2024.2.0 kan administratörer aktivera aktivitets- och resursspårning (ART) av data för att felsöka problem med Application Server. ART-data som fångas ger detaljerade insikter om minne och CPU-användning. Detta kan vara användbart om servern upplever [Serverresurshanterare (SRM)](https://help.tableau.com/current/server-linux/sv-se/perf_guidelines.htm#SRM)\-omstarter på grund av mättat inbyggt minne med Application Server (VizPortal).

**Viktigt:** När du aktiverar ART skrivs ytterligare poster till vizportals java- och cpp-loggar. Du bör inte låta ART vara aktiverat efter att du är klar med undersökningen. Se till att inaktivera ART för att undvika extra diskutrymmesanvändning.

### Aktivera ART-data på Tableau Server

Så här aktiverar du ART-data:

1. Öppna en kommandotolk som administratör på den ursprungliga noden (noden där TSM är installerad).
2. Kör följande tsm-kommandon:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Application Server-loggar finns här som standard:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### Inaktivera ART

Inaktivera ART-data efter att du har slutfört undersökningen. För att inaktivera ART kör du följande kommandon i en kommandotolk:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart