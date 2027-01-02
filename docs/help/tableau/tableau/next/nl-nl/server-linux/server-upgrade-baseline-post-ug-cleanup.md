---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fd7a3e9f316c853b6985cfbdc3f8b99bc8b604ee28b19f3a2bf6a043262d0db
title: Opschoning na upgrade
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41155d2e42a1f52d69f1f0300a1de7204d4af0594eae782cf1d2948842c8a7a3
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opschoning na upgrade

Zoals besproken in [Hoe de Tableau Server-upgrade werkt](https://help.tableau.com/v0.0/server-linux/nl-nl/server-upgrade-how-upgrade-works.htm), installeert het upgradeproces van Tableau Server een nieuwe versie naast uw bestaande versie. Nu de upgrade is voltooid en geverifieerd, kunt u de oudere versie van Tableau Server verwijderen om schijfruimte vrij te maken. Dit is een optionele stap.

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