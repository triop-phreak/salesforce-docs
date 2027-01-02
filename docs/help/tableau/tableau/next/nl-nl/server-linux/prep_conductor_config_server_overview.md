---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3e37c06fb259d1fc7822a01c95750817386392b5b5fce0fd8982187e86bb306
title: Tableau Prep Conductor inschakelen en configureren op Tableau Server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50c78da978551b1b6cbf5bc5055c7c7067c9e84a7a44b71abfdec6fde8d0a348
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep Conductor inschakelen en configureren op Tableau Server

_Ondersteund in Tableau Server versie 2019.1 en hoger._

U hebt een licentie voor Tableau Prep Conductor via Databeheer, per implementatie, die gebruiker- of kerngebaseerd is. Een implementatie omvat een productie-installatie van Tableau Server met licentie en niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen. Zie de [Tableau-implementatiegids](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_welcome.htm) voor meer informatie over de implementatie.

Zie [Licentie voor Databeheer](https://help.tableau.com/v0.0/server-linux/nl-nl/dm_license.htm) voor meer informatie over de werking van Tableau Prep Conductor-licenties.

### Servertopologie

Wanneer u Tableau Server installeert en Tableau Prep Conductor inschakelt, met behulp van de Databeheer\-productcode, wordt Tableau Prep Conductor standaard automatisch ingeschakeld door het installatieprogramma.

Voor installaties met meerdere knooppunten is standaard één instantie van Tableau Prep Conductor ingeschakeld op elk knooppunt waarop een backgrounder is geïnstalleerd. In het onderstaande voorbeeld is Tableau Prep Conductor ingeschakeld op knooppunt 2 en 3, waarop ook de backgrounders zijn ingeschakeld, maar niet op knooppunt 1, 4 en 5.

![De Tableau Server-statuspagina met Tableau Prep Conductor ingeschakeld op knooppunt 2 en 3, waarop ook de backgrounders zijn ingeschakeld, maar niet op knooppunt 1, 4 en 5.](/tableau/next/nl-nl/server-linux/nl-nl/Img/prep_conductor_multinode.png)

Hieronder ziet u een visuele weergave van die workflow:

![Een flowdiagram dat u door het proces van het installeren en configureren van een nieuwe Tableau Server leidt, evenals het upgraden van een bestaande server.](/tableau/next/nl-nl/server-linux/nl-nl/Img/prep_conductor_config_server_workflow.png)

## Volgende stap:

Nieuwe Tableau Server-installaties: [Stap 1 (nieuwe installatie): Tableau Server installeren met Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_new_install.htm)

Bestaande Tableau Server-installaties: [Stap 1 (bestaande installatie): Tableau Prep Conductor inschakelen](https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_add_to_existing_install.htm)

### Wie kan dit doen?

Serverbeheerders kunnen Tableau Server installeren en Tableau Prep Conductor inschakelen.

Instellingen op serverniveau kunnen worden geconfigureerd door Tableau Server-beheerders. Instellingen op siteniveau kunnen worden geconfigureerd door Tableau Server- en sitebeheerders.

## Andere artikelen in deze sectie