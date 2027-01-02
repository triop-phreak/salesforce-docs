---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba5bd56ee02171ecbd3758d1b0800b470d9ccd7f20f5b6bded1c511bd8dbd047
title: Activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9aed6b4653582a067110a813ee4f8d8388fdcc7fbd9c681c59caaeff2104580f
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

Activiteitenlogboekgebeurtenissen worden opgeslagen in de mappen `vizportal` en `vizqlserver` op de lokale vaste schijf.Standaard bevinden deze mappen zich op `/var/opt/tableau/tableau_server/data/tabsvc/logs/`.Zoek in elke directory naar bestanden met de naam `<process name>-cepp-canonical-events_*.log` waarin gebeurtenissen en bewerkingen worden geregistreerd voor uw implementatie.

Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/server-linux/nl-nl/activity_log_schema.htm) voor een volledige lijst met gebeurtenissen in het activiteitenlogboek.

## Andere artikelen in deze sectie