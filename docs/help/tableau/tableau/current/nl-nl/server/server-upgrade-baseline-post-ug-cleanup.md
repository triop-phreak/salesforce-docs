---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd5bf2ea4bd077f611deba93bacc7dc366ef7723fb1a5968d8f536bfcee62663
title: Opschoning na upgrade
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7a67c73bfc2e8812b4fc6441cd56373c4318bd42132a54ce6a38b6b3113e849
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Opschoning na upgrade

Zoals besproken in [Hoe de Tableau Server-upgrade werkt](https://help.tableau.com/current/server/nl-nl/server-upgrade-how-upgrade-works.htm), installeert het upgradeproces van Tableau Server een nieuwe versie naast uw bestaande versie. Nu de upgrade is voltooid en geverifieerd, kunt u de oudere versie van Tableau Server verwijderen om schijfruimte vrij te maken. Dit is een optionele stap.

## Vorige versie verwijderen

Een versie van Tableau Server verwijderen:

1. Open het Configuratiescherm, klik op Een programma verwijderen en zoek de versie die u wilt verwijderen.
    
    Zorg ervoor dat u de juiste versie selecteert om te verwijderen:
    
    - Het verwijderen van eerdere versies van Tableau Server heeft geen invloed op de actieve versie. U verwijdert alleen onnodige bestanden van die eerdere versies.
    - Verwijder **niet** de huidige, actieve versie. Wanneer u de huidige, actieve versie van Tableau Server verwijdert, wordt de server gestopt en worden serverspecifieke bestanden en mappen verwijderd. Er kunnen echter wel enkele elementen achterblijven. Bij het verwijderen wordt er geen back-up van uw opslagplaatsdata gemaakt.
2. Klik op Verwijderen voor de geselecteerde Tableau Server-versie.

## 'Tableau Server'-mappen verwijderen uit de directory `\packages`

Na een upgrade ziet u meerdere versies van Tableau Server-mappen in de map \\packages. Zodra de upgrade is voltooid, kunt u de mappen verwijderen die betrekking hebben op de oudere versie waarvan u de upgrade hebt uitgevoerd. U kunt deze herkennen aan de versiecode in de mapnaam. Bijvoorbeeld `scripts.<version_code>`. Zie [Serverversie bekijken](https://help.tableau.com/current/server/nl-nl/version_server_view.htm) voor meer informatie over versiecodes.