---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 344767cc6128196b10c1031f5df583501b7d47262acb96e2cc83549f53c5ce4e
title: Aktivitetslogg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/sv-se/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79ee90cb55421ad24a71bc716e0c2ced6aa07a95f3eed5c728c6665a299aaca5
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivitetslogg

Om du har Tableau Server med Advanced Management registreras aktivitetsloggfiler automatiskt för detaljerad analys och granskning.

Använd loggarna om du vill:

- **Visa och analysera händelsedata:** Få tillgång till detaljerade händelsedata för Tableau Server, samla in efterlevnadsinformation och spåra aktiviteter på dina platser.Alla händelser inkluderar en tidsstämpel och ett ID för aktören och, om relevant, ett ID för det påverkade innehållet.
- **Ändringar av granskningsbehörigheter:** Spåra och granska behörighetsändringar, som att lägga till eller ta bort användare från en grupp, flytta innehåll mellan projekt och uttryckligen ändra behörigheterna för innehåll.Detta är viktigt för att implementera ordentliga kontroller för efterlevnadsändamål.
- **Komplettera Admin Views:** Förbättra informationen från Admin Views för att spåra platsaktivitet och användningsmätvärden.Du kan integrera aktivitetsloggdata med övervakningsverktyg, till exempel Splunk eller Amazon EventBridge, för att fråga loggfält och svara på frågor, som de senaste 10 åtgärderna som en användare utförde, vem som senast utförde en innehållshändelse och vilken den senaste innehållsåtgärden var.

## Åtkomst till aktivitetslogghändelser

Aktivitetslogghändelser lagras i mapparna `vizportal` och `vizqlserver` på den lokala hårddisken.Mapparna finns som standard på `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`.I varje katalog finns det filer med namnet `<process name>-cepp-canonical-events_*.log` som registrerar händelser och åtgärder för driftsättningen.

En fullständig lista över aktivitetslogghändelser finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/server/sv-se/activity_log_schema.htm).

## Andra artiklar i det här avsnittet