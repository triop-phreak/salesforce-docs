---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa8b87bc68bcb7fa0ec4c72fbb38cb324f008b4614898f45d30542ab37e838b0
title: Aan de slag met de Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f4284517293826c1ab917598ad6091e7ce0b82a212461685b0c4fd841a150a4
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Resource Monitoring Tool van Tableau

Dit artikel helpt u op weg met Resource Monitoring Tool van Tableau. Het bevat links naar andere artikelen met informatie die u moet voorbereiden voordat u Resource Monitoring Tool installeert, links naar upgrades en andere nuttige bronnen.

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## Vóór de installatie

### Productcompatibiliteit met Tableau Server

De Resource Monitoring Tool kan worden geïnstalleerd om ondersteunde Tableau Server-versies te bewaken.

In de onderstaande tabel staat de versiecompatibiliteit aangegeven tussen Resource Monitoring Tool(RMT) en Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT-versie</th><th>Ondersteuning van besturingssystemen</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> versie</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Resource Monitoring Tool Server (RMT Server) en compatibiliteit van agents

Over het algemeen raden we aan om dezelfde versie van RMT Server en de agent te installeren, zodat u er zeker van kunt zijn dat ze compatibel zijn. Als u agents hebt die versies gebruiken die niet compatibel zijn met de RMT Server-versie, wordt er een kritiek incident geregistreerd. Zie [Incidenten met agents](https://help.tableau.com/current/server/nl-nl/rmt-incidents-agents-unlicensed.htm) voor meer informatie.

### Begrippen en termen

Maak kennis met de concepten en termen die worden gebruikt in de onderwerpen Resource Monitoring Tool. Zie [Concepten](https://help.tableau.com/current/server/nl-nl/rmt-concepts.htm) voor meer informatie.

### Installatiearchitectuur

De Resource Monitoring Tool omvat twee hoofdcomponenten: Resource Monitoring Tool Server (RMT Server) en een agent. De RMT-server moet op een aparte computer worden geïnstalleerd en de agent wordt op elk knooppunt van uw Tableau Server Cluster geïnstalleerd. Zie [De Resource Monitoring Tool van Tableau installeren](https://help.tableau.com/current/server/nl-nl/rmt-admin-installation.htm) voor meer details over de installatiearchitectuur.

Een algeheel overzicht van de Resource Monitoring Tool\-installatie. Dit diagram toont een Tableau Server Cluster met drie knooppunten.

![Diagram dat de relaties tussen een masterserver en Tableau-serverclusters aangeeft voor zowel productie- als ontwikkelings-/testdoeleinden.](/tableau/current/nl-nl/server/nl-nl/Img/rmt-setup-architecture.png)

### Minimale hardwarevereisten en -aanbevelingen voor Resource Monitoring Tool

Resource Monitoring Tool verzorgt alle verwerking, aggregatie, opslag en webinterfaces voor de bewakingsdata die zijn verzameld via uw Tableau Server-installatie. Voor productiedoeleinden moet de computer waarop u Resource Monitoring Tool installeert, voldoen aan of de minimale hardware-aanbevelingen overtreffen. Zie [Minimale hardwarevereisten en -aanbevelingen voor Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-min-hardware-req.htm) voor meer details.

### Controlelijst vóór installatie voor Resource Monitoring Tool

Bekijk, voordat u Resource Monitoring Tool installeert, deze actiepunten en voltooi alle noodzakelijke stappen: [Controlelijst vóór installatie: Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-install-checklist.htm)

## Resource Monitoring Tool upgraden

Zie [Resource Monitoring Tool upgraden](https://help.tableau.com/current/server/nl-nl/rmt-admin-upgrade.htm) Voor instructies over hoe u Resource Monitoring Tool kunt upgraden.

## Problemen oplossen

Bekijk zeker onze [Problemen met Resource Monitoring Tool van Tableau oplossen](https://help.tableau.com/current/server/nl-nl/rmt-faq.htm) voor antwoorden op veelgestelde vragen voordat u contact opneemt met de ondersteuning.

## Andere artikelen in deze sectie