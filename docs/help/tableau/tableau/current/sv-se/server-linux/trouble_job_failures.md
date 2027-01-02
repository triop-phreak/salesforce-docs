---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9c27b7062a83a88c2c43c45f2c6f29780808758e1b8b6f2abe888a4e5a7b2d2
title: Felsökning av jobbfel på grund av fel på tjänst
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trouble_job_failures.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trouble_job_failures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6991078cc5ebb438a21adac6763a167f67cd75da36e8e6ab41d8b406f71f556f
description: Understand error messages for job failures caused by service failures.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsökning av jobbfel på grund av fel på tjänst

Från och med Tableau Server version 2021.1 finns det en ny uppsättning felmeddelanden som informerar dig om när jobb misslyckas på grund av ett problem med en tjänst. I det här avsnittet förklaras meddelandena och deras innebörd.

Ett felmeddelande visas i detta format:

<nodeId>
<service>\_<instanceId>.<version>: <error>

Det finns fyra felkategorier:

- **Missing status** (status saknas) – Om en tjänst inte kan rapportera sin status, till exempel om en nod är nere, om tabadminagent inte kan rapportera sin status eller om en tjänst har misslyckats på ett sätt som resulterar i att de beroende tjänsterna inte kan installeras, visas detta som ett ”Missing status”-fel.
- **Failed to update configuration** (Det gick inte att uppdatera konfigurationen) – Om en tjänst inte kan uppdatera sin konfigurationsfil visas detta som ett ”Failed to update configuration”-fel. Detta kan inträffa under uppgraderingar när du försöker tillämpa väntande ändringar av nya tjänster. Se tjänstens kontrollapplogg, `<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` för mer information om felet.
- **Failed to reach the requested state. Current state:<currentState>** (Det gick inte att nå det begärda tillståndet. Aktuell status:Aktuell status: <aktuell status – Om det inte går att installera/ta bort/starta/stoppa en tjänst resulterar detta i ett ”failed to reach requested state”-fel. Detta kan inträffa under uppgraderingar när nya tjänster installeras och gamla tas bort. Möjliga alternativ för <currentState> är: DEPLOY\_FAILED, INSTALL\_FAILED, DISABLE\_FAILED, ENABLE\_FAILED, CONFIGURE\_FAILED, UNINSTALL\_FAILED, REMOVE\_FAILED. De vanligaste är: INSTALL\_FAILED, UNINSTALL\_FAILED och REMOVE\_FAILED. Se tjänstens kontrollapplogg, `<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` för mer information om felet.
- **Failed to start/stop. Current status: <currentStatus>** (Det gick inte att starta/avbryta. Aktuell status: <aktuell status>) Detta inträffar om en tjänst som ska köras stoppas eller om en tjänst som ska stoppas fortsätter att köras. Möjliga värden i <currentStatus> är: ACTIVE, BUSY, PASSIVE, UNLICENSED, DOWN, STATUS\_UNAVAILABLE och DEGRADED. De tre första (ACTIVE, BUSY, PASSIVE) anses vara statusar som ”körs”. De fyra sista är statusar som ”avbrutits”. Se huvudserviceloggen, `<dataDir>\tabsvc\logs\<service>\<service>_<nodeId>-<instanceId>.log` för mer information om felet.

Ett exempel på ett felmeddelande är:

This job failed due to unexpected error: 'ServiceOperationTimeoutException'
One or more services failed to reach their expected state.
node1:
     vizportal\_0.2021.4.0.0: Failed to reach requested state. Current state: INSTALL\_FAILED

Från och med version 2021.3 har ytterligare ett felmeddelande lagts till för andra och tredje feltyperna som matchar felen i kontrollappens loggfil.