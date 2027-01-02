---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3732f087d80de21eafb98852e316a43366fe4dd7b976e9b42c81f9fc37e738f
title: Tableau Server schalen op AWS
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6db63c5ff1a75eeff320204764618bdcb0bd8e00c706d2cec9e04cf13f263e8
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server schalen op AWS

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Tableau Server is ontworpen om op te schalen met meer CPU-kernen en -geheugen, en om uit te schalen wanneer u servers toevoegt. Met deze architectuur kunt u het gebruik van computerresources maximaliseren en tegelijkertijd enorm schalen.

Als u redundantie wilt inbouwen, moet u extra servers toevoegen die kopieën van de opslagplaats, het bestandsarchief en andere processen hosten. In dit scenario moet u de initiële server isoleren in een eigen knooppunt en idealiter zo min mogelijk serverprocessen uitvoeren.

**Opmerking:** Hoewel u een licentie met 8 kernen kunt splitsen over twee machines met 4 kernen, raden wij u aan om dit alleen te doen in stappen van 8 kernen.

## Load balancing

Op AWS verdeelt Elastic Load Balancing (ELB) het binnenkomende appverkeer automatisch over meerdere Amazon EC2-instanties in de cloud. Hiermee kunt u een hogere fouttolerantie in uw toepassingen bereiken en wordt naadloos de vereiste hoeveelheid load balancing-capaciteit geboden om appverkeer te verdelen.

U kunt ELB gebruiken om aanvragen over meerdere gateways in een Tableau Server-cluster te verdelen. In de onderstaande figuur hebben alle drie de knooppunten gateways, die worden gebruikt om aanvragen naar beschikbare serverprocessen door te sturen. In tegenstelling tot het proces van de opslagplaats zijn er geen passieve of stand-by gatewayprocessen, alle gateways zijn actief. Wanneer u een loadbalancer aan een Tableau Server-cluster toevoegt, behoort de URL die door Tableau Server-gebruikers wordt gebruikt toe aan de loadbalancer en niet aan de oorspronkelijke Tableau Server.

![Een flowdiagram dat de load balancing-architectuur over drie Tableau-servers aangeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ts_aws_elb.png)

## Hoge beschikbaarheid

Nu u redundantie voor het bestandsarchief, de opslagplaats en de gateway hebt gecreëerd door extra knooppunten toe te voegen, kunt u ook redundantie creëren voor de oorspronkelijke Tableau Server. U kunt dit doen door een back-up te maken van de initiële Tableau Server. Hoewel de back-up tijdens de installatie moet worden gelicentieerd, telt deze niet mee als een van de drie toegestane omgevingen volgens de gebruikersovereenkomst voor de eindgebruiker (EULA) van Tableau.

Om hoge beschikbaarheid te configureren, moet u een fail-overcluster uitvoeren. Als u configureert voor hoge beschikbaarheid, voert de initiële Tableau Server mogelijk weinig of geen Tableau Server-processen uit. Zie [Hoge beschikbaarheid](https://help.tableau.com/current/server/nl-nl/distrib_ha.htm) in de Help van Tableau Server voor meer informatie.