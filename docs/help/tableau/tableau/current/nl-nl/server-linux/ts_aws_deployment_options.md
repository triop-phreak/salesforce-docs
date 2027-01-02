---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a65b7e15a4a48b8a924102d96a6124e5e9d2d54c87031c85752f2167a631e2b5
title: Implementatieopties Tableau Server op AWS
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59098d8011e38415b2edfdb76875947c255a138d22d2a07917d3302f0c901b89
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Implementatieopties Tableau Server op AWS

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server zelf implementeren op een Amazon EC2-instantie die u zelf inricht, Tableau Server implementeren met behulp van de AWS CloudFormation-sjablonen in Tableau Server op AWS Quick Start of Tableau Server op AWS implementeren met behulp van een Amazon AWS CloudFormation-sjabloon in de AWS Marketplace. De onderstaande tabel toont de verschillen tussen de opties.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS zelf-implementatie</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Productieklaar</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Upgraden mogelijk</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Opschalen</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Uitschalen (knooppunten toevoegen)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Active Directory-ondersteuning</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>BYOL-licentie</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Ondersteunt de nieuwste versie van Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr></tbody></table>

Hieronder worden de implementatieopties nader beschreven:

- **Zelf-implementatie op een Amazon EC2-instantie** biedt de meeste flexibiliteit en opties om Tableau Server aan te passen aan uw omgeving. Als u snel een systeem wilt opstarten, kunt u het beste Tableau Server op AWS Quick Start of het Tableau Server-aanbod (BYOL) in AWS Marketplace gebruiken.
    
    Zelf-implementatie van Tableau Server op een Amazon EC2-exemplaar wordt aanbevolen voor ontwikkelings-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk opgeschaald of uitgebreid moeten worden. U kunt Tableau Server upgraden zonder dat u uw VM hoeft te vervangen.
    
    Zie [Zelf één Tableau Server implementeren op AWS](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_single_server.htm) voor meer informatie over zelf-implementatie. Zie [Zelf Tableau Server implementeren op AWS in een gedistribueerde omgeving](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_multiple_server.htm) voor meer informatie over implementatie in een gedistribueerde omgeving.
- **Tableau Server op AWS Quick Start** installeert Tableau Server op een zelfstandige Amazon EC2-instantie of op een cluster van zelfstandige Amazon EC2-instanties waarop Microsoft Windows Server, CentOS of Ubuntu Server wordt uitgevoerd met behulp van een AWS CloudFormation-sjabloon. Met deze implementatiestrategie kunt u snel live gaan en uw totale kosten beperken.
    
    Tableau Server op AWS Quick Start wordt aanbevolen voor ontwikkel-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk opgeschaald of uitgebreid moeten worden. U kunt uw eigen licentie (BYOL) gebruiken of [contact opnemen met verkoop](https://www.tableau.com/nl-nl/about/contact#contact_sales) voor een productcode. U kunt Tableau Server upgraden zonder dat u uw VM hoeft te vervangen. Zie de [Tableau Server op AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/) voor meer informatie over het installeren van Tableau Server met behulp van de snelstartgids.
    
    Voor andere, gespecialiseerde Quick Starts voor Tableau Server op AWS zie:
    
    - [Modernisering van cloudanalyse op AWS Quick Start: end-to-end cloudanalyse met Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server op AWS Quick Start voor de gezondheidszorg: Tableau Server op AWS voor HIPAA-werklasten](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) in AWS Marketplace** installeert een single-node-instantie van Tableau Server (BYOL) op AWS met slechts een paar klikken. Deze oplossing maakt gebruik van AWS CloudFormation-scripts die Tableau Server bij het starten implementeren. Zo sluiten ze beter aan op de manier waarop AWS Quick Starts vandaag de dag werken en garanderen ze een uniforme klantervaring.
    
    U kunt [contact opnemen met verkoop](https://www.tableau.com/nl-nl/about/contact#contact_sales) voor een productcode of, nadat Tableau Server op het Amazon EC2-exemplaar draait, kunt u een Tableau Server\-licentie aanschaffen en de bijbehorende productcode activeren. Zie de [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5) voor meer informatie over AWS Marketplace. De aanbiedingen van Tableau Server AWS Marketplace hebben de volgende beperkingen:
    
    - Eén machine, alleen omhoog schalen (verticaal schalen).
    - Geen Active Directory. Alleen lokale authenticatie. Zie [Zelf één Tableau Server implementeren op AWS](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_single_server.htm) als u Active Directory-verificatie nodig hebt.
    - Kan worden geïmplementeerd op een specifieke set optimale Amazon EC2-instantietypen en -grootten.
    - Ondersteunt Windows en Linux.
    - Ondersteunt de nieuwste versies van Tableau.
    - Upgrade Tableau Server zonder dat u uw VM hoeft te vervangen.

Zie [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm) voor meer informatie over licentieopties voor Tableau Server.