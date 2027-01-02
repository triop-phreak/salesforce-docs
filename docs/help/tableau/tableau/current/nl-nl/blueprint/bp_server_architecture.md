---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a4e17122614e99ed0e0699b78915793156a26dd129530e1bc0a36e593293fbd
title: Tableau-platformarchitectuur
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6905488e50495cd4e0a0d0ccdf4c4cb1eb47327534cbc3837fd74ea1f31c1570
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-platformarchitectuur

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

## Tableau Server

Tableau Server biedt uw gebruikers een volledig en modern analyseplatform. De architectuur van Tableau is flexibel, waardoor u het platform vrijwel overal kunt gebruiken. U kunt Tableau Server on-premises, in uw privécloud of datacenter, op Amazon EC2, Google Cloud Platform, MS Azure of Alibaba Cloud installeren. Tableau Server kan ook op virtualisatieplatforms worden uitgevoerd.

Meerdere serverprocessen werken samen om diensten op verschillende niveaus te leveren. Zie [Tableau Server-processen](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) op Tableau Public voor meer informatie over hoe de processen samenwerken. Omdat Tableau Server kan worden geïntegreerd met een aantal componenten in uw IT-infrastructuur, is het belangrijk om te begrijpen hoe Tableau Server integreert met uw IT-infrastructuur. Raadpleeg Tableau Server-processen ([Windows](https://help.tableau.com/current/server/nl-nl/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/processes.htm)) voor meer informatie over processen. In Deel 2 van de Tableau Server-implementatiegids [Deel 2 - De basisprincipes van de referentiearchitectuur voor de implementatie van Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part2.htm) vindt u meer informatie over Tableau Server-processen zoals geïmplementeerd in de referentiearchitectuur voor de minimaal geschikte Tableau Server-implementatie.

## Tableau Cloud

Tableau Cloud is een SaaS-implementatie (software-as-a-service) en gebouwd om op te schalen naar duizenden sites met duizenden geografisch verspreide gebruikers in een multi-tenantomgeving (gedeeld computergebruik). Tableau Cloud maakt voor een betrouwbare ervaring gebruik van functies met hoge beschikbaarheid die beschikbaar zijn in de best practices van de product- en cloudarchitectuur. Tableau Cloud ondersteunt een hybride data-architectuur met een mix van netwerken, waaronder on-premises, privécloud en openbare cloud. Het volgende diagram is een illustratie op hoog niveau van Tableau's interne implementatie van Tableau Cloud:

![Een diagram geeft via verschillende databases en cloudplatforms het pad van dataverzoeken van clients naar een Tableau Cloud-server aan.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_tol_architecture.png)

Tableau beheert veel verschillende databronnen, waaronder SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query en bestanden zonder opmaak in verschillende netwerken. Dataverbindingen in de openbare cloud worden over het algemeen rechtstreeks tot stand gebracht. Voor privéverbindingen faciliteert een groep Tableau Bridge-diensten de live on-premisesmogelijkheden of de mogelijkheden voor VPC-databasequery's en geplande extractvernieuwingen.

Zie voor meer informatie:

- [Whitepaper over schaalbaarheid via cloud van Tableau (in het Engels)](https://www.tableau.com/nl-nl/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Directe verbindingen met clouddata](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm)
- [Aan de slag met Tableau Bridge](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm)
- [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm)