---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1182e07403573a331d004aca28ef854d1efeea8382b36416ab00915d5797972
title: Incidenter i Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 141977772e28f09596660e93a417a4a744ce9b1d4d340e73e293bb27f43435f7
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter i Resource Monitoring Tool

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

Från och med version 2019.3 ger [Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm), som licensieras som en del av [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm), en omfattande bild av Tableau Servers hälsotillstånd med hjälp av ett webbgränssnitt för alla dess funktioner. [Resource Monitoring Tool Agent](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#agent-service) körs på samtliga noder i Tableau-klustret och övervakar deras prestanda och aktivitet, som sammanställs av [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/sv-se/rmt-concepts.htm#master-service).

Incidenter bör konfigureras och användas för att hjälpa till att upptäcka när ovanliga situationer uppstår. Det inkluderar en mängd olika händelser för både Tableau Server och servern som den körs på. Globala incidenter kan konfigureras, men de kan åsidosättas per miljö. Det finns tre nivåer av incidenter: Info, Varning och Kritisk. Mer information finns i [Tableau Resource Monitoring Tool – incidenter](https://help.tableau.com/v2019.3/server/sv-se/rmt-incidents-index-incidents.htm).

Förutom Hardware and Environment Down som beskrivs i [Övervakning av maskinvara](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_monitoring.htm) loggas incidenter av följande orsaker:

- [Extraktfel](https://help.tableau.com/current/server/sv-se/rmt-incidents-extract-failure.htm) – loggas som en varning när det finns ett extraktfel i Tableau.
- [Långsamma frågor](https://help.tableau.com/current/server/sv-se/rmt-incidents-slow-query.htm) – loggas om en fråga överskrider tröskelvärdet. En Slow Query-händelse kommer som standard att generera en varning om en datafråga tar minst 30 sekunder att köra.
- [Långsam visning](https://help.tableau.com/current/server/sv-se/rmt-incidents-slow-view.htm) – loggas om en visningsförfrågan överskrider tröskelvärdet. Som standard utlöses en varning om en långsam visningsförfrågan tar minst 1 minut att läsas in.
- [Olicensierade agenter](https://help.tableau.com/current/server/sv-se/rmt-incidents-agents-unlicensed.htm) – loggas som kritisk om Tableau Server inte har rätt licens för att använda Tableau Resource Monitoring Tool.