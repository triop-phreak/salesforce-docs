---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b98dc208aee1c6bbdbc2d02f8063d3d3a6701dbf05ef1d8da56a912983aa6f6
title: Implementatieopties Tableau Server op Microsoft Azure
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16d8d36de99bc5e1c06790c4bcc26c004593486286e20d89435bd3848877c841
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Implementatieopties Tableau Server op Microsoft Azure

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server implementeren op Microsoft Azure door zelf te implementeren, met behulp van Azure Quick Start voor implementatie op één VM met Linux of via een vooraf geconfigureerde implementatie op een Azure Marketplace-VM. De onderstaande tabel toont de verschillen tussen de opties.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Azure VM zelf-implementatie</th><th style="text-align: center;">Azure Quick Start</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>Productieklaar</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Tableau upgraden zonder de VM te vervangen</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Installeren op Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Installeren op Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Opschalen</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Uitschalen (knooppunten toevoegen)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td></tr><tr><td>Active Directory-ondersteuning</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/redx.png" alt="Rood X-pictogram."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>BYOL-licentie</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr></tbody></table>

Hieronder worden de implementatieopties nader beschreven:

- **Zelf implementeren op Azure VM**: biedt de meeste flexibiliteit en opties om Tableau Server aan te passen aan uw omgeving. Als u een systeem start dat slechts gedurende een korte periode zal worden uitgevoerd (bijvoorbeeld voor test- of evaluatiedoeleinden), gebruikt u in plaats daarvan de Tableau Server op Azure Marketplace VM.
    
    Zelfimplementatie van Tableau Server op een Azure VM wordt aanbevolen voor ontwikkel-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk moeten worden opgeschaald.
    
    Zie [Zelf één Tableau Server implementeren op Microsoft Azure](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_single_server.htm) voor meer informatie over zelf-implementatie. Zie [Zelf Tableau Server implementeren op Microsoft Azure in een gedistribueerde omgeving](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_multiple_server.htm) voor meer informatie over implementatie in een gedistribueerde omgeving.
- **Tableau Server op Azure Quick Start**: installeert Tableau Server met behulp van een Azure Resource Manager-sjabloon op een zelfstandige Azure VM met CentOS, Redhat Enterprise Linux (RHEL) of Ubuntu Server, met alle vereiste infrastructuurelementen. Met deze implementatiestrategie kunt u snel live gaan en uw totale kosten beperken.
    
    De Tableau Server op Azure Quick Start wordt aanbevolen voor ontwikkel-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk moeten worden opgeschaald of uitgebreid. U kunt uw eigen licentie (BYOL) gebruiken of [contact opnemen met verkoop](https://www.tableau.com/nl-nl/about/contact#contact_sales) voor een productcode. U kunt Tableau Server upgraden zonder dat u uw VM hoeft te vervangen. Zie [Tableau Server Linux Enkel knooppunt](https://azure.microsoft.com/nl-nl/resources/templates/tableau-server-single-node/) op de Microsoft-website voor meer informatie over het installeren van Tableau Server met behulp van de Quick Start.
- **Azure Marketplace VM**: een van de snelste manieren om Tableau Server op Microsoft Azure aan de praat te krijgen, op basis van een vooraf geconfigureerde Server-afbeelding, is via de Azure Marketplace. Met deze optie installeert u Tableau Server op een Azure VM met Windows. Tableau Server in Azure Marketplace is alleen beschikbaar via een BYOL-model (bring your own license). Nadat Tableau Server op de Azure VM operationeel is, kunt u een Tableau Server\-licentie kopen en de bijbehorende productcode activeren. De Tableau Server Azure Marketplace VM's worden alleen aanbevolen voor snelle test- en proof-of-concept-omgevingen.
    
    Een Azure Marketplace VM installeren
    
    1. Ga naar de Azure Portal Marketplace en zoek naar Tableau Server.
    2. Selecteer Tableau Server en Maak (Create) de afbeelding.
    3. Voer uw abonnementsdata in en kies een resourcegroep en een implementatielocatie.
    4. Selecteer de grootte van uw virtuele machine.
    5. Configureer optionele functies, zoals uw schijftype, opslagaccount, subnet, enz.
    6. Valideer uw serverconfiguratie.
    7. Implementeer uw Tableau Server.

Zie [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.