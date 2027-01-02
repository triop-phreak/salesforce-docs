---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 947becefdca5c80cf08ec6f2c3cb64c315c80abed1f626ca2565ac41af5a0fc0
title: Zelf Tableau Server implementeren op Microsoft Azure in een gedistribueerde omgeving
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b0f4dec7c24a5a7d53b0bd345b6efba2a463fb6062e5d0ecb2af24a09e6a5a3
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zelf Tableau Server implementeren op Microsoft Azure in een gedistribueerde omgeving

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server uitvoeren op twee virtuele machines (VM's) in een gedistribueerde omgeving, ook wel een cluster genoemd. Als u Tableau Server echter wilt uitvoeren in een gedistribueerde omgeving met hoge beschikbaarheid (HA), moet u drie of meer virtuele machines (VM) van Microsoft Azure van hetzelfde type en dezelfde capaciteit starten en deze configureren als werkknooppunten. In dit scenario wordt ervan uitgegaan dat u drie Microsoft Azure-VM's hebt met Tableau Server op elk instantie geïnstalleerd. Eén instantie is geconfigureerd als primair knooppunt en de andere twee instanties zijn geconfigureerd als extra knooppunten.

Gebruik de volgende stappen om Tableau Server te installeren en implementeren op een cluster van drie VM's van Microsoft Azure in een configuratie met hoge beschikbaarheid en schaalbaarheid.

## Stap 1: een Azure Virtual Network (VNet) maken

U moet beschikken over een bestaand Azure Virtual Network (VNet) met een privésubnet dat drie beschikbaarheidszones beslaat. Zie [Azure Virtual Network](https://docs.microsoft.com/nl-nl/azure/virtual-network/virtual-networks-overview), [Plannen en ontwerpen van Azure Virtual Networks](https://docs.microsoft.com/nl-nl/azure/virtual-network/virtual-network-vnet-plan-design-arm) en [Een virtueel netwerk met meerdere subnetten maken](https://docs.microsoft.com/nl-nl/azure/virtual-network/virtual-networks-create-vnet-arm-pportal) op de website van Microsoft Azure voor informatie over het plannen en maken van een VNet met openbare en privé-subnetten.

## (Optioneel) Stap 2: een Azure Active Directory Service voor het VNet maken

Volg de stappen in [Azure Active Directory Domain Services inschakelen via de Azure-portal](https://docs.microsoft.com/nl-nl/azure/active-directory-domain-services/active-directory-ds-getting-started) op de website van Microsoft Azure om een volledig beheerde Samba-gebaseerde directory in Microsoft Azure te maken. Wanneer u een directory maakt met Microsoft AD, maakt de Azure Active Directory Service twee directoryservers en DNS-servers. De directoryservers worden in verschillende subnetten in uw virtuele netwerk aangemaakt voor redundantie, zodat uw directory toegankelijk blijft, zelfs als er een storing optreedt.

Gebruik het privésubnet binnen uw Azure VNet om Microsoft AD te maken, zodat u Tableau Server in meerdere beschikbaarheidszones kunt uitvoeren.

**Opmerking:** Als u SSL wilt gebruiken met uw implementatie, gebruikt u Microsoft Azure Application Gateway in plaats van Microsoft Azure Load Balancer.

![Een diagram van een multi-zone implementatie voor Tableau Server in Microsoft Azure.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ts_azure_three_zone_primary_worker.png)

## Stap 3: drie Azure VM's implementeren

Implementeer drie Microsoft Azure virtuele machines (VM's) in drie [Beschikbaarheidszones](https://docs.microsoft.com/nl-nl/azure/availability-zones/az-overview#regions-that-support-availability-zones). Zorg ervoor dat u een regio selecteert die beschikbaarheidszones ondersteunt. Selecteer een VM die voldoet aan de [systeemvereisten](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_virtual_machine_selection.htm) voor Tableau Server. U gebruikt één knooppunt als de initiële server en twee nieuwe knooppunten als aanvullende servers. Alle instanties moeten van hetzelfde type zijn en dezelfde capaciteit hebben.

Nadat u de VM's van Microsoft Azure hebt gestart, maakt u er verbinding mee vanaf een van de RDGW-instanties (Extern bureaublad-gateway) met behulp van de referenties die u hebt ontsleuteld voor het lokale beheerdersaccount.

## Stap 4: Tableau Server installeren en configureren

U installeert Tableau Server op de virtuele machines (VM) van Microsoft Azure die u in [Zelf Tableau Server implementeren op Microsoft Azure in een gedistribueerde omgeving](#Step3) hebt opgestart, en u configureert de instanties als een initiële server en de rest als extra servers. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie over het installeren en configureren van Tableau Server op een initiële server en op extra servers.

Gebruik een bastionhost om de toegang tot VM's binnen het virtuele netwerk te beheren. Zie [Een bastionomgeving plannen](https://docs.microsoft.com/nl-nl/microsoft-identity-manager/pam/planning-bastion-environment) op de Microsoft Azure-website voor meer informatie.

## Stap 5: een Azure Load Balancer maken voor het Tableau Server-cluster

Lees het [Azure Load Balancer-overzicht](https://docs.microsoft.com/nl-nl/azure/active-directory-domain-services/active-directory-ds-getting-started) op de website van Microsoft Azure en volg de stappen om een loadbalancer te starten binnen uw Azure Virtual Network (VNet).

1. Maak en start een internetgerichte loadbalancer of een intern toegankelijke loadbalancer:
    
    - Om een openbare, op internet gerichte loadbalancer te starten, volgt u de stappen in [De belasting van virtuele machines verdelen over beschikbaarheidszones met een standaard loadbalancer met behulp van Azure Portal](https://docs.microsoft.com/nl-nl/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) op de website van Microsoft Azure en selecteer de twee openbare subnetten. Zorg ervoor dat u de loadbalancer met SSL configureert, zoals uitgelegd in [Een toepassingsgateway configureren voor SSL-offload met behulp van Azure Portal](https://docs.microsoft.com/nl-nl/azure/application-gateway/application-gateway-ssl-portal) op de website van Microsoft Azure.
    - Om een intern toegankelijke loadbalancer te starten, volgt u de stappen in [Een interne loadbalancer maken in de Azure Portal](https://docs.microsoft.com/nl-nl/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) op de website van Microsoft Azure en selecteert u de twee privé-subnetten.
2. Zorg ervoor dat uw beveiligingsgroep zo is geconfigureerd dat alleen toegang via poort 80 of 443 is toegestaan, waarbij de bron is beperkt tot hosts of bereiken van hosts die toegang hebben tot Tableau Server.
3. Geef het pingpad op als /.
4. Selecteer de Tableau Server-instanties en zorg ervoor dat **Enable CrossZone Load Balancing** is geselecteerd zodat de loadbalancer het verkeer kan verdelen over de instanties in meerdere beschikbaarheidszones.
5. Werk Tableau Server bij om de loadbalancer te gebruiken. Zie [Een loadbalancer toevoegen](https://help.tableau.com/current/server-linux/nl-nl/distrib_lb.htm) in de Help van Tableau Server voor meer informatie.