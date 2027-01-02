---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20e3967272f39dd95a4fac75807c6e026ba1f105e218e02b1d25643386bc2ee8
title: Siteactiviteit monitoren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b06596dc2b6f2b79a517f5951deea9635653dec9582b60913493b234b23a3d7b
description: Monitor site activity with administrative views and Admin Insights.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Siteactiviteit monitoren

Monitor sitegebruik en -activiteit met deze vooraf gemaakte beheerweergaven en databronnen.

- **Beheerdersweergaven:** de set met ingebedde dashboards die u kunt openen vanaf de statuspagina. Deze tonen bijna realtime-informatie over wat er op uw site gebeurt. U kunt ze gebruiken om de activiteit op de site te bekijken, maar u kunt ze niet wijzigen of u erop abonneren.

- **Beheerdersinzichten:** de databronnen en de startwerkmap zijn gepubliceerd in het project Beheerdersinzichten op uw site. De data worden dagelijks bijgewerkt en kunnen worden gebruikt om aangepaste beheerdersdashboards voor uw organisatie te bouwen.

U kunt uw data voor beveiliging of aangepaste analyses controleren door gebeurtenislogboeken van tenants en sites op te halen met behulp van de volgende aanvullende functies.

- **Tableau Cloud Manager (TCM) REST API:** de platformdatamethoden halen logboeken voor tenant- en sitegebeurtenissen op. Gebruikers met de rol Cloudbeheerder hebben toegang tot deze gebeurtenissen met behulp van elke client die API-aanroepen kan uitvoeren. Zie [Platformdata](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/platform_data.html) in de TCM REST API-referentie voor meer informatie.
- **Activiteitenlogboek:** met het activiteitenlogboek worden gebeurtenislogboeken van sites voor analysedoeleinden naar een Amazon Simple Storage Service (S3)-bucket verzonden. Voor gebruik van het activiteitenlogboek hebt u een Amazon Web Services (AWS)-account, een Amazon S3-bucket voor ontvangst van data, en een AWS Key Management Service (KMS)-sleutel nodig. Zie [Activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm) voor meer informatie.

## Andere artikelen in deze sectie