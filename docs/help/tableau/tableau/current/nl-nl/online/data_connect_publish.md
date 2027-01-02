---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88b6e06b389f9c9335a0a50252e7ca510f7c22f362399d28d59f3ed50e0d2c8a
title: Publiceren met Data Connect
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/nl-nl/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfd636c4d5bc1e13637e01af9ce38636e57b6ee372b7bea29388bc164888697f
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Publiceren met Data Connect

Vanaf september 2025 is Tableau Data Connect niet langer beschikbaar voor nieuwe implementaties. We raden bestaande klanten aan hun Data Connect-implementatie te migreren naar [Private Connect](https://help.tableau.com/current/online/nl-nl/private_connect_migrate_from_bridge.htm) of [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm). Data Connect wordt in de toekomst buiten gebruik gesteld.

Data Connect is een product dat wordt beheerd door sitebeheerders. Maar het kan wel query's voor alle gebruikers op een Tableau Cloud-site verwerken. Creators die inhoud publiceren, moeten rekening houden met enkele zaken wanneer ze via Data Connect verbinding maken met een privénetwerk. Deze punten worden hieronder beschreven. Explorers en Viewers maken gebruik van Data Connect, maar weten meestal niet of Data Connect wel of niet wordt gebruikt.

## Connectiviteit van de database

Data Connect implementeert de Bridge-client die databasequery's verwerkt. De Bridge-clients die in Data Connect worden gebruikt, zijn afzonderlijke implementaties van Tableau Bridge op Linux voor containers. Daarom ondersteunt Data Connect alle databaseconnectoren en databaseverificatiepatronen die Tableau Bridge op Linux voor containers ondersteunt. Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor meer informatie.

Data Connect ondersteunt zowel live- als geëxtraheerde databronnen.

Data Connect ondersteunt alleen databasestuurprogramma's die voor Linux zijn gemaakt. De stuurprogramma's moeten worden opgenomen in de basis-image die sitebeheerders tijdens de Data Connect-installatie configureren.

## Data Connect gebruiken om privédata op te vragen

Creators die via Dat Connect verbinding moeten maken met privénetwerkdata [volgen hetzelfde proces voor het maken van een verbinding met data](https://help.tableau.com/current/pro/desktop/nl-nl/basicconnectoverview.htm) in Tableau Desktop en voor het publiceren in Tableau Cloud. Er zijn twee extra stappen nodig om de data actueel te houden met Data Connect:

- Bij het instellen van Data Connect maken sitebeheerders pools. Pools definiëren de databasedomeinen die Data Connect gebruiken. Query's naar dat databasedomein worden naar de Data Connect Bridge-client verzonden.
- (Alleen gepubliceerde databronnen) Databroneigenaren moeten voor elke databron één extra actie uitvoeren nadat ze deze in Tableau Cloud hebben gepubliceerd om Data Connect te kunnen gebruiken.

Nadat een databron is gepubliceerd, kunt u de referenties van die databron roteren en andere aspecten van de verbindingsinformatie bijwerken. Zie [Bridge-verbindingsinformatie bijwerken](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm).

- **Ingesloten databronnen gebruiken**: Data Connect ondersteunt het raadplegen van ingesloten databronnen. Er zijn veel voordelen verbonden aan het gebruik van gepubliceerde databronnen om gecentraliseerde databronnen op te schalen. Zie [Ingesloten databronnen gebruiken](https://help.tableau.com/current/online/nl-nl/to_bridge_eds.htm) voor meer informatie.
- **Vernieuwingsschema's instellen**: met Data Connect kunt u regelmatige vernieuwingen van geëxtraheerde data plannen. Zie [Een vernieuwingsschema instellen voor een privénetwerk](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm).
- **E-mailmeldingen beheren**: als uw sitebeheerder dit heeft ingeschakeld, ontvangt u e-mailmeldingen over mislukte vernieuwingen voor alle databronnen die u bezit. Wanneer vernieuwing van uw databronnen wordt beheerd door Data Connect, zal het type meldingen dat u ontvangt, wanneer u de meldingen ontvangt, en de meldingen die u kunt configureren, verschillen van Tableau Cloud-meldingen. Zie [E-mailmeldingen voor Bridge beheren](https://help.tableau.com/current/online/nl-nl/to_bridge_eds.htm).

## Problemen met fouten in afzonderlijke query's oplossen

Individuele taken worden door de Data Connect Bridge-client verwerkt. Om de onderliggende oorzaak te bepalen, zijn de vereiste stappen voor probleemoplossing afhankelijk van het gebruikersscenario.

Sitebeheerders hebben toegang tot data over alle vernieuwingstaken die door Data Connect worden uitgevoerd. Zie [Status van Data Connect-query's monitoren](https://help.tableau.com/current/online/nl-nl/data_connect_admin.htm#Monitori) voor meer informatie over toegang tot deze data.

De databron met taakprestaties in Beheerdersinzichten is vooral handig om te bepalen of problemen vaak voorkomen in dezelfde database of bij dezelfde Data Connect-agent.

Als de status van een knooppunt niet in orde is, kunnen de Bridge-clients en de query's die ze uitvoeren, mislukken. Zie [Problemen met service-initialisatie en -status oplossen](https://help.tableau.com/current/online/nl-nl/data_connect_admin.htm#Troubles) voor het oplossen van problemen met de status van knooppunten.

### Fouten met live query's

Fouten met live query's ontstaan wanneer een gebruiker een dashboard opent met een live databron die is geconfigureerd voor het gebruik van Data Connect. Deze fouten geven aan dat er een probleem is met de verbinding met de database. Zie [Oorzaken identificeren voor problemen met livequery's](https://help.tableau.com/current/online/nl-nl/to_bridge_troubleshoot.htm#livequery) voor stappen om veelvoorkomende problemen op te lossen.

### Mislukte extractvernieuwingen

Databroneigenaren ontvangen e-mailmeldingen als het vernieuwen van een extract mislukt. In deze e-mailmeldingen staan foutmeldingen die u kunnen helpen bij het oplossen van het probleem. Zie [Oorzaken identificeren van problemen met geplande vernieuwingen](https://help.tableau.com/current/online/nl-nl/to_bridge_troubleshoot.htm#refresh) voor meer informatie over hoe eigenaren van databronnen problemen met hun taken kunnen oplossen.