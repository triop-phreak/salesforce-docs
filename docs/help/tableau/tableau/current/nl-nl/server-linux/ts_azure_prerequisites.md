---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cc934fa3ae1549b4c64ff18cb235d986aaaabb9d9b92ed10b1ad96dd9a53946
title: Wat u moet weten voordat u begint
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 762d1003ebcf2176f3bbf6ce5c5ad6c9a08da7838de33aa7643fa077e5cd2cf3
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wat u moet weten voordat u begint

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Voordat u Tableau Server op Microsoft Azure implementeert, moet u over het volgende beschikken:

- Een Microsoft Azure-abonnement. Als u nog geen abonnement hebt, kunt u zich aanmelden voor een gratis proefperiode op de website van de [gratis proefversie van Microsoft Azure](https://azure.microsoft.com/nl-nl/pricing/free-trial/).
- Een Tableau Server\-licentie.
    
    - Voor een zelfstandige Tableau Server-implementatie moet u [contact opnemen met het verkoopteam](https://www.tableau.com/nl-nl/about/contact#contact_sales) voor een productcode.
    - Voor een clustergebaseerde implementatie hebt u een gebruikersgebaseerde licentie nodig (die alle geautoriseerde gebruikers van Tableau Server omvat), een kerngebaseerde licentie (met minimaal 16 kernen) of een Tableau Server\-abonnementslicentie. [Neem contact op met het verkoopteam](https://www.tableau.com/nl-nl/about/contact#contact_sales) om een productcode te krijgen.
    
    Zie [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.
- Een Secure Shell (SSH)-client of Remote Desktop Protocol (RDP)-client is op uw computer geïnstalleerd. Als u verbinding maakt vanaf een computer met Microsoft Windows, moet u een SSH-client installeren, zoals [PuTTY](http://www.putty.org/), of een Remote Desktop Protocol (RDP)-client zoals [xrdp](http://www.xrdp.org/), om verbinding te maken met uw VM van Azure met Linux. Zie [Extern bureaublad installeren en configureren om verbinding te maken met een Linux-VM in Azure](https://docs.microsoft.com/nl-nl/azure/virtual-machines/linux/use-remote-desktop) op de website van Microsoft Azure voor meer informatie.
- Tableau Server-installatieprogramma. U kunt het installatieprogramma downloaden op de downloadpagina van de [Tableau Server-proefversie](http://www.tableau.com/nl-nl/products/server/download).