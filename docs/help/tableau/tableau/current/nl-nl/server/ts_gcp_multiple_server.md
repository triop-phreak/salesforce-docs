---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a861ee4157a735afac243f58a5380597f05fc1f4f2b84220c63364a03f7af0c
title: Zelf Tableau Server implementeren op het Google Cloud-platform in een gedistribueerde omgeving
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 577a775b9b4af2bd420ba590071210a47aac156b493ff2fab1bb160e60c38b20
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf Tableau Server implementeren op het Google Cloud-platform in een gedistribueerde omgeving

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server uitvoeren op twee virtuele machines (VM's) in een gedistribueerde omgeving, ook wel een cluster genoemd. Als u Tableau Server echter wilt uitvoeren in een gedistribueerde omgeving met hoge beschikbaarheid (HA), moet u drie of meer virtuele machines (VM) van Google Compute Engine (GCE) van hetzelfde type en dezelfde capaciteit starten en deze configureren als extra knooppunten. In dit scenario wordt ervan uitgegaan dat u drie VM's van Google Compute Engine hebt, met Tableau Server op elk instantie geïnstalleerd. Eén instantie is geconfigureerd als het eerste knooppunt en de andere twee instanties zijn geconfigureerd als extra knooppunten.

Gebruik de volgende stappen om Tableau Server te installeren en implementeren op een cluster van drie VM's van Google Compute Engine in een configuratie met hoge beschikbaarheid en schaalbaarheid.

## Stap 1: een Virtual Private Cloud (VPC) van Google Cloud Platform maken

U moet beschikken over een bestaande Google Cloud Platform-VPC (Virtual Private Cloud) met een aangepast subnet en een openbaar subnet in drie verschillende zones. Zie [VPC-netwerken gebruiken](https://cloud.google.com/vpc/docs/using-vpc) op de website van Google voor informatie over het plannen en maken van een aangepast VPC-netwerk met aangepaste subnetten.

![Diagram van drie beschikbaarheidszones.](/tableau/current/nl-nl/server/nl-nl/Img/ts_gcp_three_zone.png)

## Stap 1: Een HIPAA-conform project maken in Google Cloud Platform

Raadpleeg de tutorial [Een HIPAA-conform project in Google Cloud opzetten](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) en maak gebruik van de Cloud Healthcare Data Protection Toolkit. Met deze architectuur kunt u in een paar stappen een op Google Cloud gebaseerde infrastructuur bouwen door de configuratie als code te behandelen. Het volgende diagram illustreert hoe de architectuur u helpt te voldoen aan best practices voor beveiliging en naleving, door gebruik te maken van herbruikbare bouwstenen: een Cloud Deployment Manager-configuratiescript van Google Cloud en geparametriseerde configuratiesjablonen.

![Diagram van drie beschikbaarheidszones.](/tableau/current/nl-nl/server/nl-nl/Img/ts_gcp_three_zone.png)

## Stap 2: drie VM's van Google Compute Engine implementeren

Implementeer drie virtuele machines (VM's) van Google Compute Engine van hetzelfde type en dezelfde capaciteit in het privésubnet, met elke VM in een eigen zone. Selecteer VM's die voldoen aan de [systeemvereisten](https://help.tableau.com/current/server/nl-nl/ts_gcp_virtual_machine_selection.htm) voor Tableau Server. U installeert Tableau Server op elk van de VM's van Google Compute Engine en gebruikt één knooppunt als de initiële server en de twee andere knooppunten als extra servers.

Zie [Gedistribueerde Tableau Server-installaties met een hoge beschikbaarheid](https://help.tableau.com/current/server/nl-nl/distrib_ha.htm) en [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm) voor meer informatie over het installeren van Tableau Server in een gedistribueerde Windows-omgeving.

![Architectuurdiagram met drie primaire zones.](/tableau/current/nl-nl/server/nl-nl/Img/ts_gcp_three_zone_primary_worker.png)

## Stap 3: een Google Cloud Platform-loadbalancer maken voor het Tableau Server-cluster

Lees [Een loadbalancer instellen](https://cloud.google.com/iap/docs/load-balancer-howto) op de website van Google en volg de stappen om een loadbalancer te starten binnen uw Google Cloud Platform Virtual Private Cloud (VPC).

1. Maak en start een internetgerichte loadbalancer of een intern toegankelijke loadbalancer:
    
    - Om een openbare, op internet gerichte loadbalancer te starten, volgt u de stappen in [HTTP(S)-loadbalancing instellen](https://cloud.google.com/compute/docs/load-balancing/http/) op de website van Google en selecteert u de twee openbare subnetten. Zorg ervoor dat u de loadbalancer met SSL configureert, zoals uitgelegd in [SSL-certificaten](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) op de website van Google.
    - Om een intern toegankelijke loadbalancer te starten, volgt u de stappen in [Interne loadbalancing instellen](https://cloud.google.com/compute/docs/load-balancing/internal/) op de website van Google en selecteert u de twee privé-subnetten.
2. Zorg ervoor dat de firewallregels van uw VPC-netwerk zo zijn geconfigureerd dat alleen toegang op poort 80 of 443 is toegestaan, waarbij de bron is beperkt tot hosts of bereiken van hosts die toegang hebben tot Tableau Server. Zie [Overzicht van firewallregels](https://cloud.google.com/vpc/docs/firewalls) op de website van Google voor meer informatie over firewallregels.
3. Geef het pingpad op als /.
4. Selecteer de Tableau Server\-instanties en volg de instructies in [Cross-regionale loadbalancing maken](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) op de website van Google, zodat de loadbalancer het verkeer over de instanties in meerdere zones kan verdelen.
5. Werk Tableau Server bij om de loadbalancer te gebruiken. Zie [Een loadbalancer toevoegen](https://help.tableau.com/current/server/nl-nl/distrib_lb.htm) in de Help van Tableau Server voor meer informatie.