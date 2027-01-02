---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a7e23067a7e65cc8841795a9ea35c355e08a1a74d95b13e2b5ca92dfcd8c1ce
title: Aktivitetslogg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74aa45adebe0affecb9b4be6745244dab53193db1009fd065291f65d29fafd9c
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

Aktivitetslogghändelser lagras i mapparna `vizportal` och `vizqlserver` på den lokala hårddisken.Mapparna finns som standard på `/var/opt/tableau/tableau_server/data/tabsvc/logs/`.I varje katalog finns det filer med namnet `<process name>-cepp-canonical-events_*.log` som registrerar händelser och åtgärder för driftsättningen.

En fullständig lista över aktivitetslogghändelser finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/server-linux/sv-se/activity_log_schema.htm).

## Andra artiklar i det här avsnittet