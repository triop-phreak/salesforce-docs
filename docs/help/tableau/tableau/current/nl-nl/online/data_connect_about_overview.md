---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 142d2476e11f85e86e475beb0a9552184e1fbb2ab33b561896ce042503258299
title: Over Data Connect
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/nl-nl/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 379476555d81a22e568f48fae4ecd5cb729979138351d00c25ae6182d731213b
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Data Connect

Vanaf september 2025 is Tableau Data Connect niet langer beschikbaar voor nieuwe implementaties. We raden bestaande klanten aan hun Data Connect-implementatie te migreren naar [Private Connect](https://help.tableau.com/current/online/nl-nl/private_connect_migrate_from_bridge.htm) of [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm). Data Connect wordt in de toekomst buiten gebruik gesteld.

Met Data Connect krijgen Tableau Cloud-gebruikers toegang tot databronnen in uw privénetwerk of cloudservice. Data Connect werkt als een model met gedeelde verantwoordelijkheid. Bij dit model leveren klanten de fysieke of virtuele computerbronnen en fungeert Tableau als host en beheerder van het Data Connect Kubernetes-cluster op die bronnen.

In uw omgeving houdt het Data Connect Kubernetes-cluster toezicht op een set containers. De containers ondersteunen de looptijdomgeving die uit één of meerdere Bridge-clients bestaat. De Bridge-client is het programma dat taken uitvoert en veilige communicatie tussen uw organisatie via de firewall mogelijk maakt.

Data Connect-services omvatten:

- Clusterbewaking en probleemoplossing: Tableau monitort de status en het gebruik van de Bridge-client. Er wordt telemetriedata verzameld om ervoor te zorgen dat bronnen op de meest effectieve en efficiënte manier worden gebruikt.
- Clusteronderhoud: upgrades worden automatisch geïmplementeerd en de bediening en het onderhoud van de cluster zijn eigendom van en worden volledig uitgevoerd door Tableau. Data Connect optimaliseert automatisch de implementatie voor uw werklast op basis van de behoeften en de beschikbare rekenpool.
- Meldingsbewaking: incidentbeheer wordt continu geboden om problemen snel op te lossen en de impact op het bedrijf te beperken.

## Connector-ondersteuning

Data Connect ondersteunt dezelfde connectors als Tableau Bridge voor Linux. Raadpleeg [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor een volledig overzicht van de connectiviteitsopties.

## Omgevingsondersteuning

Data Connect ondersteunt momenteel on-premise- en VCP-omgevingen: Amazon Web Services (AWS), Microsoft Azure en Google Cloud Platform (GCP). Data Connect-knooppunten zijn compatibel met één Tableau Cloud-site. Knooppunten moeten in hetzelfde netwerk worden geïnstalleerd als de data. Daarom moeten klanten rekening houden met minimaal drie knooppunten per privénetwerk om de beschikbaarheid van de service te behouden. Data Connect-knooppunten moeten speciaal voor Data Connect zijn bedoeld. U kunt geen andere containers implementeren in het cluster dat eigendom is van Tableau. En u kunt geen bestaand cluster gebruiken voor Data Connect.

## Architectuur

De Data Connect-architectuur bestaat uit drie hoofdcomponenten en verantwoordelijkheidsgrenzen. Hoewel er enige overlap is, is Tableau voornamelijk verantwoordelijk voor de applicatie- en indelingslagen en zijn klanten verantwoordelijk voor de infrastructuur (berekening, besturingssysteem, netwerken en opslag) en waar deze zich bevindt.

![](/tableau/current/nl-nl/online/nl-nl/Img/data_connect_setup_579x566.png)

1. Tableau Cloud communiceert met de Kubernetes-indelingsservice om de Kubernetes-indeling te implementeren, bewaken en beheren.
2. Wanneer u Data Connect start, wordt een beveiligde verbinding tot stand gebracht met de indelingsproviderservice via poort 443.
3. Nadat de service is geconfigureerd, implementeert een Kubernetes-cluster een of meer containers met Bridge-clients. Deze Bridge-clients zijn verantwoordelijk voor het uitvoeren van Tableau-workloads.
4. Tableau Cloud-gebruikers melden zich aan bij Tableau Cloud om te communiceren met de Data Connect-service.
5. Tijdens de installatie initialiseren Bridge-clients een verbinding met Tableau Cloud via HTTPS. Nadat de verbinding is geslaagd, initiëren Bridge-clients een veilige communicatie in twee richtingen met uw Tableau Cloud-omgeving via een WebSocket (wss://)-verbinding.
6. Query's die vanuit Tableau Cloud worden gestart, worden op uw database uitgevoerd ter ondersteuning van eindgebruikersanalyses.

## Beveiliging

Zie [Data Connect-beveiliging](https://help.tableau.com/current/online/nl-nl/data_connect_security.htm).

## Data Connect-componenten

![](/tableau/current/nl-nl/online/nl-nl/Img/data_connect_object_relationship.png)

Het primaire onderdeel van de Data Connect-oplossing is een cluster. Het cluster is een Kubernetes-cluster dat uit een of meerdere knooppunten bestaat. Elk Kubernetes-knooppunt host minimaal één container, die op zijn beurt de Bridge-client host. De Bridge-client voert live- en extractiequery's uit.

Een pool is een logische groepering van netwerkregels die bepaalt welke clusters specifieke query's moeten voltooien. In de context van implementatieplanning fungeert een pool als host van een verzameling eindpunten (domeinen of IP-adressen) ten behoeve van load balancing. Domeinen omvatten privéclouddata, relationele data, bestandsdata, enzovoort.

Elke pool wordt aan een cluster toegewezen om een cluster toegang te geven tot databronnen en deze te vernieuwen. U kunt de belasting verdelen door meerdere pools aan een cluster toe te voegen.

## Implementatieoverzicht

![](/tableau/current/nl-nl/online/nl-nl/Img/data_connect_admin-tasks.png)

Voer om te beginnen een script uit op elk van uw Linux-servers. Met dit script configureert u een door Tableau beheerd Kubernetes-cluster in uw omgeving. Het Kubernetes-cluster wordt beheerd door Tableau.

Nadat Kubernetes is geconfigureerd, implementeert u een Docker-container in het cluster. Tableau implementeert en beheert vervolgens de Bridge-client in de container op afstand. Nadat u deze configuratie met Tableau tot stand hebt gebracht, kunt u verbindingen toewijzen aan de databronnen van uw privénetwerk.

Download de whitepaper [Toegang krijgen tot uw privénetwerkdata met Tableau Cloud - Best practices voor Data Connect en Tableau Bridge](https://www.tableau.com/nl-nl/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (in het Engels) voor meer informatie over de implementatie van Data Connect .

## Connectiviteit van de database

Query's worden beheerd vanuit de Bridge-client in het cluster. Uw data worden rechtstreeks van de Bridge-client naar Tableau Cloud verzonden. Data Connect vereist geen externe netwerktoegang, gaten in de firewall of externe machinetoegang.

![](/tableau/current/nl-nl/online/nl-nl/Img/data_connect_query_data_flow.png)

1. De Bridge-client brengt via beveiligde WebSockets (wss://) een permanente verbinding tot stand met de Tableau Cloud Data Connect-service. De client wacht vervolgens op een aanvraag van Tableau Cloud.
2. - Voor databronnen met liveverbindingen of virtuele verbindingen, start Tableau Cloud een query naar de Bridge-client.
    - Voor databronnen met extractverbindingen die vernieuwingsschema's gebruiken, ontvangt de client het verzoek om het schema te vernieuwen. De client neemt vervolgens contact op met Tableau Cloud via een beveiligde verbinding (https://) voor de databronbestanden (.tds).
3. De Bridge-client maakt met gebruik van de in de jobaanvraag opgenomen referenties verbinding met de privénetwerkdata.
4. De database retourneert de resultaten van de query.
5. De Bridge-client ontvangt de payload en stuurt deze terug naar de Data Connect-service.