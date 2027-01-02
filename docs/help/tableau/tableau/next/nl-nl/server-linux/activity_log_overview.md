---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37e3d1ac009ef1abe527ebd42bafb858537cb8d1c9d0c765a34e74de5523367
title: Activiteitenlogboek
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3b5553307f5ba0dc5245334c64f1c2a30381c5acbd0b7e4b8275466f714f464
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

Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/v0.0/server-linux/nl-nl/activity_log_schema.htm) voor een volledige lijst met gebeurtenissen in het activiteitenlogboek.

## Andere artikelen in deze sectie