---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 176e0ca9baae201b995801b45fd72af0982d9350eb0ec4bd0f0f851968909ec8
title: Opschoning na upgrade
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ec1ef3928022c0756fb9d7436ea875df0d6ead8ccb05135eae92f4076a02911
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opschoning na upgrade

Zoals besproken in [Hoe de Tableau Server-upgrade werkt](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-how-upgrade-works.htm), installeert het upgradeproces van Tableau Server een nieuwe versie naast uw bestaande versie. Nu de upgrade is voltooid en geverifieerd, kunt u de oudere versie van Tableau Server verwijderen om schijfruimte vrij te maken. Dit is een optionele stap.

## Vorige versie verwijderen

Gebruik deze procedure om schijfruimte vrij te maken door pakketten voor eerdere versies van Tableau Server te verwijderen nadat u een upgrade hebt uitgevoerd naar een nieuwere versie van Tableau Server.

1. Controleer in het bestand environment.bash welke versie van Tableau Server momenteel in gebruik is. Typ bij een opdrachtprompt het volgende in:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Controleer welke versies van het Tableau Server\-pakket op uw computer zijn geïnstalleerd.
    
    - Op RHEL-achtige distributies, inclusief CentOS, voert u de volgende opdracht uit:
        
        yum list installed tableau-server"\*"
    - Op Ubuntu voert u de volgende opdracht uit:
        
        apt list --installed tableau-server"\*"
3. Verwijder het Tableau Server\-pakket met uw pakketbeheerder.
    
    - Op RHEL-achtige distributies, inclusief CentOS, voert u de volgende opdracht uit:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Op Ubuntu voert u de volgende opdrachten uit:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```