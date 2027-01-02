---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd83be79e3bbee176bc0d98b30630a1d8fa7f7fc544fda6a88bb0fa66b54ae1e
title: Wat u moet weten voordat u begint
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55d6e8acfaa93352c2599332d11bf1de98b21a6b84d9cc83315b64f14f6cf3f9
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wat u moet weten voordat u begint

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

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
    
    Zie [Licentieverleningsoverzicht](https://help.tableau.com/v0.0/server/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.
- Extern bureaublad van Microsoft is op uw computer geïnstalleerd. U gebruikt Extern bureaublad om u aan te melden bij de VM waarop Tableau Server wordt gehost. Extern bureaublad is standaard geïnstalleerd op Windows-besturingssystemen. Als u een Mac gebruikt, kunt u Extern bureaublad als client installeren via het [Microsoft Download Center](https://www.microsoft.com/nl-nl/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). Als u verbinding maakt vanaf een computer met Linux, kunt u [rdesktop](http://www.rdesktop.org/) gebruiken om verbinding te maken met uw Azure VM met Microsoft Windows. Ze [Hoe u verbinding maakt en inlogt op een virtuele machine van Azure met Windows](https://docs.microsoft.com/nl-nl/azure/virtual-machines/windows/connect-logon) op de website van Microsoft Azure.
- Tableau Server-installatieprogramma. U kunt het installatieprogramma downloaden op de downloadpagina van de [Tableau Server-proefversie](http://www.tableau.com/nl-nl/products/server/download).