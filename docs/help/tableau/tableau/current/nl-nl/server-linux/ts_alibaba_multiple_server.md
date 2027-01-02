---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84f3d571faa128c6ca10d18bc93fadc5e75a8b6748eb8f1f190ad8aa34eb09bb
title: Zelf Tableau Server implementeren op Alibaba Cloud in een gedistribueerde omgeving
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8995ba3f675ce0313bdd9d7f5b1bc5cb4fd9429ff0fd71bfc0220f0ac6103c78
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf Tableau Server implementeren op Alibaba Cloud in een gedistribueerde omgeving

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server uitvoeren op twee virtuele machines (VM's) in een gedistribueerde omgeving, ook wel een cluster genoemd. Als u Tableau Server echter wilt uitvoeren in een gedistribueerde omgeving met hoge beschikbaarheid (HA), moet u drie of meer Alibaba Cloud Elastic Compute Service (ECS)-instanties van hetzelfde type en dezelfde capaciteit starten en deze configureren als extra knooppunten. In dit scenario wordt ervan uitgegaan dat u drie ECS-instanties hebt, waarbij Tableau Server op elke instantie is geïnstalleerd. Eén instantie is geconfigureerd als het eerste knooppunt en de andere twee instanties zijn geconfigureerd als extra knooppunten.

Gebruik de volgende stappen om Tableau Server te installeren en implementeren op een cluster van drie ECS-instanties in een configuratie met hoge beschikbaarheid en schaalbaarheid.

## Stap 1: Maak een Alibaba Virtual Private Cloud (VPC)

U moet beschikken over een bestaande Alibaba Virtual Private Cloud (VPC) met een privé- en een openbaar subnet in drie verschillende zones. Zie [Een VPC plannen en ontwerpen](https://www.alibabacloud.com/help/doc-detail/54095.htm) (in het Engels) op de Alibaba-website voor informatie over het plannen en maken van een aangepast VPC-netwerk met aangepaste subnetten.

![Architectuur met meerdere zones, met openbare en privésubnetten in elke zone.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ts_alibaba_three_zone.png)

## Stap 2: Implementeer drie ECS-instanties

Implementeer drie ECS-instanties van hetzelfde type en dezelfde capaciteit in het privésubnet en verdeel de knooppunten over de beschikbare zones. Selecteer instanties die voldoen aan de [systeemvereisten](https://help.tableau.com/current/server-linux/nl-nl/ts_alibaba_virtual_machine_selection.htm) voor Tableau Server. U installeert Tableau Server op elk van de ECS-instanties en gebruikt één knooppunt als de initiële server en de twee andere knooppunten als aanvullende servers.

Zie [Gedistribueerde Tableau Server-installaties met een hoge beschikbaarheid](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha.htm) en [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie over het installeren van Tableau Server in een gedistribueerde Linux-omgeving.

![Een netwerkdiagram dat de implementatiearchitectuur voor een Tableau Server op Alibaba Cloud verduidelijkt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ts_alibaba_three_zone_primary_worker.png)

## Stap 3: Maak een Alibaba Server-loadbalancer voor de Tableau Server-cluster

Lees [Hoge beschikbaarheid implementeren met een behulp van Server-loadbalancer](https://www.alibabacloud.com/help/doc-detail/59331.html) (in het Engels) op de Alibaba-website en volg de stappen om een loadbalancer te starten binnen uw Alibaba Virtual Private Cloud (VPC).

1. Maak en start een openbare, internetgerichte loadbalancer. Volg de stappen in [Hoge beschikbaarheid implementeren met een behulp van Server-loadbalancer](https://www.alibabacloud.com/help/doc-detail/59331.htm) (in het Engels) op de Alibaba-website.
2. Zorg ervoor dat uw ECS-beveiligingsgroep is geconfigureerd om alleen toegang toe te staan op poort 80 of 443, waarbij de bron beperkt is tot hosts of bereiken van hosts die toegang krijgen tot Tableau Server. Zie [Cases voor het configureren van ECS-beveiligingsgroepen](https://www.alibabacloud.com/help/doc-detail/65408.html) (in het Engels) op de Alibaba-website voor meer informatie over ECS-beveiligingsgroepen.
3. Geef het pingpad op als /.
4. Selecteer de Tableau Server\-instanties en volg de instructies in [Regio-overschrijdende loadbalancing bereiken via Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html) (in het Engels) op de Alibaba-website, zodat de loadbalancer het verkeer over de instanties in meerdere zones kan verdelen.
5. Werk Tableau Server bij om de loadbalancer te gebruiken. Zie [Een loadbalancer toevoegen](https://help.tableau.com/current/server-linux/nl-nl/distrib_lb.htm) in de Help van Tableau Server voor meer informatie.