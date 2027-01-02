---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 600af61d4220fa6784207503ee15c42c983a771836ac400c8e0db0295a0df004
title: Activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/nl-nl/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aa52fb446b7501cdc000c702c11d2194cb3cdb147c5bf2747328572eb06ba49
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Activiteitenlogboek

Als u Tableau Server met Advanced Management hebt, worden er automatisch activiteitenlogboekbestanden vastgelegd voor gedetailleerde analyse- en controledoeleinden.

Gebruik deze logboeken voor het volgende:

- **Gebeurtenisdata bekijken en analyseren:** raadpleeg gedetailleerde gebeurtenisdata voor Tableau Server en om compliance-informatie vast te leggen en activiteiten bij uw sites te volgen.Alle gebeurtenissen hebben een tijdstempel en de ID van degene die de gebeurtenis heeft uitgevoerd en indien van toepassing de ID van de betrokken inhoud.
- **Wijzigingen in auditmachtigingen:** houd wijzigingen in machtigingen bij en controleer deze, zoals het toevoegen of verwijderen van gebruikers aan een groep, het verplaatsen van inhoud tussen projecten en het expliciet wijzigen van machtigingen voor inhoud.Dit is van essentieel belang om robuuste controles voor compliancedoeleinden te implementeren.
- **Aanvullende beheerdersweergaven:** vul de informatie aan die wordt geleverd door Beheerdersweergaven om siteactiviteiten en gebruiksstatistieken bij te houden.U kunt data uit het activiteitenlogboek integreren met monitoringtools, zoals Splunk of Amazon EventBridge, om logboekvelden te raadplegen en vragen te beantwoorden zoals de laatste 10 acties die door een gebruiker zijn uitgevoerd, wie voor het laatst een gebeurtenis op bepaalde inhoud heeft uitgevoerd en wat de laatste actie op bepaalde content was.

## Activiteitenlogboekgebeurtenissen raadplegen

Activiteitenlogboekgebeurtenissen worden opgeslagen in de mappen `vizportal` en `vizqlserver` op de lokale vaste schijf.Standaard bevinden deze mappen zich op `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`.Zoek in elke directory naar bestanden met de naam `<process name>-cepp-canonical-events_*.log` waarin gebeurtenissen en bewerkingen worden geregistreerd voor uw implementatie.

Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/server/nl-nl/activity_log_schema.htm) voor een volledige lijst met gebeurtenissen in het activiteitenlogboek.

## Andere artikelen in deze sectie