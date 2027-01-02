---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 924809428e16410d72645afc1c936d9aeba8eae177a92ce910ad3414f6ff2631
title: Een loadbalancer toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_lb.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_lb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a37655248620f121731f45c756447dba95717751c1fc34a0070aa21a2857ab13
description: Add a load balancer to distribute requests across multiple Tableau Server gateways.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een loadbalancer toevoegen

U kunt de betrouwbaarheid van Tableau Server vergroten door gateways op meerdere knooppunten uit te voeren en een loadbalancer te configureren om aanvragen over de gateways te verdelen. In tegenstelling tot het proces voor de opslagplaats, dat actief of passief kan zijn, zijn alle gatewayprocessen actief. Als een gateway in een cluster niet meer beschikbaar is, stopt de loadbalancer met het verzenden van aanvragen naar de gateway. Het algoritme van de loadbalancer dat u kiest, bepaalt hoe de gateways clientaanvragen doorsturen.

- **Kerberos**: als u Kerberos-verificatie gaat gebruiken, moet u Tableau Server configureren voor uw loadbalancer voordat u Tableau Server voor Kerberos configureert. Zie [Kerberos configureren](https://help.tableau.com/current/server/nl-nl/config_kerberos.htm) voor meer informatie.
    
    Microsoft SSPI-verificatie wordt niet ondersteund bij een loadbalancer.
- **Geteste loadbalancers**: Tableau Server-clusters met meerdere gateways zijn getest met Apache- en F5-loadbalancers.
    
    Als u een Apache-loadbalancer gebruikt en aangepaste beheerweergaven maakt, moet u rechtstreeks verbinding maken met de Tableau Server-opslagplaats. U kunt geen verbinding maken via de loadbalancer.
- **URL van Tableau Server**: wanneer een loadbalancer zich vóór een Tableau Server-cluster bevindt, behoort de URL die door Tableau Server-gebruikers wordt gebruikt toe aan de loadbalancer en niet aan het oorspronkelijke Tableau Server-knooppunt.
- **Eén eindpunt voor de loadbalancers**: u moet één URL-eindpunt configureren voor de loadbalancers. U kunt geen verschillende eindpunthosts configureren om naar dezelfde Tableau Server-implementatie om te leiden. De externe URL wordt gedefinieerd in `gateway.public.host` wanneer u Tableau Server configureert, zoals wordt beschreven in [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/proxy.htm).
- **Instellingen van de vertrouwde host**: de computer waarop de loadbalancer wordt uitgevoerd, moet bij Tableau Server worden geïdentificeerd als een vertrouwde host, zoals wordt beschreven in [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/proxy.htm).

## Tableau Server configureren voor gebruik met een loadbalancer

De instellingen die worden gebruikt om een loadbalancer voor Tableau Server te identificeren, zijn dezelfde als die worden gebruikt om een omgekeerde proxyserver te identificeren. Als voor uw Tableau Server-cluster zowel een proxyserver als een loadbalancer zijn vereist, moeten beide één externe URL gebruiken die wordt gedefinieerd in `gateway.public.host` en alle proxyservers en loadbalancers moeten worden opgegeven in `gateway.trusted` en `gateway.trusted_hosts`. Zie [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/proxy.htm).