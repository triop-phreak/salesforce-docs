---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f14e272392c8934d32ad896debb26dbcd5c4967c9c973c1f7b00dd1ae3378cd3
title: Hardware-monitoring
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad20f2c4ba2dac39c339e6b10702ae8a212b3acb3d375fb6d1ef424b800a221f
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hardware-monitoring

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Elke toepassing is slechts zo betrouwbaar en effectief als de hardware waarop deze draait. Het is belangrijk dat de onderliggende infrastructuur van uw Tableau Server-implementatie regelmatig wordt gecontroleerd op capaciteitsbeperkingen om overbelasting van het systeem te voorkomen, of het nu gaat om fysieke servers of virtuele machines, on-premises of in de cloud. Systeembeheerders dienen toezicht te houden op de CPU, het geheugengebruik, de opslag-I/O, de opslagruimte en het netwerkbandbreedtegebruik.

## Tableau Server

Vanaf versie 2019.3 en gelicentieerd als onderdeel van [Tableau Advanced Management](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) biedt de [Resource Monitoring Tool](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm) een uitgebreid overzicht van de status van Tableau Server via een online gebruikersinterface voor alle functies. De [Resource Monitoring Tool-agent](https://help.tableau.com/current/server/nl-nl/rmt-concepts.htm#agent-service) wordt uitgevoerd op elk van de knooppunten in uw Tableau-cluster en bewaakt hardwaregebruik, prestaties en activiteiten die worden verzameld door de [Resource Monitoring Tool-hoofdserver](https://help.tableau.com/current/server/nl-nl/rmt-concepts.htm#master-service). Er worden met behulp van WMI meerdere keren per seconde steekproeven uitgevoerd van processor, geheugen, schijfwachtrij en netwerk om gemiddelden te produceren. De Omgeving uitgeschakeld-gebeurtenis wordt als kritiek geregistreerd en daar wordt standaard met een interval van 15 seconden op gecontroleerd waarbij de regel van drie overtredingen geldt. Als de status offline is, of er niet binnen 30 seconden wordt gereageerd gedurende drie opeenvolgende peilingsintervallen, wordt een kritiek incident gecreëerd. Zie [Prestaties](https://help.tableau.com/current/server/nl-nl/rmt-charts.htm#performance) en [Omgeving uitgeschakeld](https://help.tableau.com/current/server/nl-nl/rmt-incidents-environment-down.htm) voor meer informatie.

![Overzicht van Tableau Resource Monitoring Tool-omgevingen.](/tableau/current/nl-nl/blueprint/nl-nl/Img/rmt-charts-environment-overview-performance.png)

AANBEVELING VOOR BEST PRACTICE:

Om voldoende speelruimte te behouden en de kans op resourcebeperkingen te verkleinen, berekent u de volgende waarden op basis van uw hardwarespecificaties en stelt u de [Drempelwaarden voor hardware-incidenten](https://help.tableau.com/current/server/nl-nl/rmt-incidents-hardware.htm) van de Resource Monitoring Tool als volgt in:

- CPU gedurende 5 minuten meer dan 80%
- Minder dan 25% geheugen beschikbaar
- Minder dan 20% schijfruimte beschikbaar

Afhankelijk van de aanpak van uw bedrijf, kan hardware-monitoring worden uitgevoerd met een op agents gebaseerde bedrijfsmonitoringservice of met [PerfMon](https://help.tableau.com/current/server/nl-nl/perf_collect_perfmon.htm) op Windows ([voorbeeldwerkmap](https://help.tableau.com/current/server/nl-nl/perf_analyze_sample_workbook.htm)). Linux-beheerders gebruiken de tools sysstat of vmstat om de te analyseren data te verzamelen in een werkmap die lijkt op de Windows-versie. In geval van implementatie op virtuele platforms, zoals VMware, HyperV of Citrix, of in de openbare cloud, inclusief [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/nl-nl/azure/virtual-machines/windows/monitor) (Azure Portal) en [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver): deze platforms hebben hun eigen hulpprogramma's voor het bewaken van de status van hun virtuele machines. Deze tools bieden doorgaans ondersteuning voor het automatisch monitoren van uw infrastructuur en waarschuwen u wanneer uw vooraf ingestelde drempelwaarden van een gebruik van 75-85% worden overschreden.

U kunt ook [TabMon](https://github.com/tableau/TabMon) gebruiken, een gratis beschikbare open source Tableau Server-tool voor clustermonitoring. TabMon biedt gestructureerde uitvoer die wordt geanalyseerd met Tableau Desktop. Bekijk [Een rondleiding door de TabMon-voorbeeldwerkmap](https://www.youtube.com/watch?v=62fZ3py0ZDA) voor meer informatie. Daarin wordt uitgelegd hoe u op Tableau Server-procesniveau toezicht kunt houden op CPU, geheugengebruik, opslag-I/O, opslagruimte en netwerkbandbreedte. Met deze informatie leert u begrijpen wanneer u Tableau Server moet schalen. U dient het bestand TabMon.config elke 300 seconden te monitoren en u dient data gedurende periodes van 30 dagen te bewaren zodat de database niet te groot wordt.

## Tableau Cloud

Een van de voordelen van Tableau Cloud is dat het wordt beheerd en geoptimaliseerd door Tableau, omdat het een SaaS-analyseplatform is. Als u verbinding maakt met on-premises data, moeten de beschikbaarheid en activiteiten van Tableau Bridge worden gemonitord. Als sitebeheerder kunt u de Tableau Bridge-client op een aantal manieren monitoren:

- [Het verkeer naar databronnen monitoren](https://help.tableau.com/current/online/nl-nl/adminview_bridge_datasources.htm) met liveverbindingen met behulp van de ingebouwde beheerweergave
- [De clientstatus monitoren op de pagina met site-instellingen](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#understand-client-status)
- [De prestaties van Bridge-extracten monitoren](https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm) met behulp van de ingebouwde beheerweergave
- Eigenaren van databronnen instellen voor meldingen over extractvernieuwing

Het is belangrijk op te merken dat eigenaren van databronnen de gebruikers zijn die e-mails ontvangen wanneer de databronnen niet goed werken. Dit is vooral relevant in het centraal beheerde model, omdat de sitebeheerders de eigenaren van de Bridge-clients zijn en het vaak nodig is om hen erbij te betrekken wanneer zich problemen voordoen die opgelost moeten worden. Omdat ze niet automatisch op de hoogte worden gesteld, stellen eigenaren van databronnen die niet de eigenaar van de Bridge-client zijn over het algemeen het automatisch doorsturen van e-mail naar sitebeheerders in om hen op de hoogte te houden van problemen.

Als u als uitgever van databronnen denkt dat een extract uitzonderlijk veel tijd in beslag neemt, kunt u verschillende dingen doen om het probleem op te lossen. Extractvernieuwing via Bridge bestaat uit twee componenten: lokaal extracten maken met Bridge en dat extract vervolgens naar Online verzenden en beschikbaar laten stellen. Als u de mogelijke oorzaak van het probleem wilt achterhalen, kunt u proberen hetzelfde extract in Tableau Desktop te maken en de duur van dit proces vergelijken met de tijd die Bridge nodig heeft om een extract te maken. Meld eventuele afwijkingen aan uw Tableau-contactpersoon voor beoordeling en ondersteuning.