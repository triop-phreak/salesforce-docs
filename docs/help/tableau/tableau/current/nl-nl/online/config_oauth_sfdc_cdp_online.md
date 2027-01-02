---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e6092fa1f1ae9ad9523be10ecb4d9e7f631c8220847ef10231d73972e74a0e2
title: Tableau Cloud-webauthoring verbinden met Salesforce Data Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e042e5dac7cf611d6ba065cdbef02be0b4210d7b06778050d98ab7e76d972fb
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Cloud-webauthoring verbinden met Salesforce Data Cloud

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

De Salesforce Data Cloud-connector is in oktober 2023 uitgebracht in Tableau Cloud. Deze connector verbindt Tableau naadloos met Data Cloud en is beschikbaar voor Tableau Desktop, Tableau Cloud, Tableau Server en Tableau Prep. Vergeleken met de oudere CDP-connector is het eenvoudiger om verbinding te maken met de Salesforce Data Cloud-connector. Deze connector toont namelijk objectlabels in plaats van API-namen en wordt aangestuurd door versnelde query's.

**Opmerking:** Data Cloud heette vroeger CDP (Customer Data Platform). De Customer Data Platform-connector is sinds oktober 2023 verouderd en is vanaf juni 2024 niet meer beschikbaar voor nieuwe verbindingen in Tableau Cloud. Vanaf oktober 2024 wordt de connector volledig uit Tableau Cloud verwijderd. Bestaande assets die gebruikmaken van de CDP-connector, moeten opnieuw worden gemaakt met behulp van de Salesforce Data Cloud-connector.

Verbind Tableau Cloud-webauthoring met het Customer Data Platform door de volgende stappen uit te voeren.

1. Selecteer op een pagina Verkennen de optie Nieuw en vervolgens Werkmap. Of selecteer het menu Data en vervolgens Nieuwe databron.
2. Selecteer in het venster Verbinding maken met data het tabblad Connectors.
3. Selecteer Salesforce Data Cloud.
4. Log in en geef toegang wanneer daarom wordt gevraagd.
5. Selecteer de dataruimte. Dataruimten vormen een logische scheiding van de data in Data Cloud. Dataruimten bestonden niet vóór de release van Salesforce in juni 2023.
6. Gebruik Object om te filteren op het type Data Cloud-object of selecteer Alle objecten.