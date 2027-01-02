---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28b9bf51c74554e31d772d13f818cc28933f2d15f9f8f197d43fb2233b11977c
title: Hoe de Tableau Server-upgrade werkt
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 634c14e533105bf6ed868947324f9c394390c924e30a8a75e28d601fa34dde47
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hoe de Tableau Server-upgrade werkt

Wanneer u een upgrade uitvoert van Tableau Server 2018.2 of hoger, verwijdert u de vorige versie niet. Het upgradeproces is zo ontworpen dat u een nieuwe versie naast uw bestaande versie installeert en vervolgens van de eerdere versie naar de latere versie overschakelt.

Wanneer u een TSM-naar-TSM-upgrade uitvoert (van versie 2018.2.x naar een latere versie), moet u uw bestaande versie blijven gebruiken tot vlak voordat u de upgrade uitvoert met behulp van het upgradescript. Als u uw bestaande versie verwijdert voordat u een upgrade uitvoert, kunt u niet meer upgraden. Voor uw eindgebruikers betekent dit dat de uitvaltijd afneemt, omdat u de nieuwe versie installeert terwijl de bestaande versie nog draait. De server draait alleen niet tijdens de periode dat het upgradescript daadwerkelijk een upgrade uitvoert naar de nieuwe versie.

Nadat u de nieuwe versie hebt geïnstalleerd en een upgrade hebt uitgevoerd, kunt u de vorige versie desgewenst verwijderen. U kunt de oudere versie onbeperkt geïnstalleerd laten, maar een reden om deze te verwijderen kan zijn om schijfruimte vrij te maken die wordt gebruikt door bestanden die specifiek zijn voor de oudere versie. Om het verschil te begrijpen tussen het verwijderen van Tableau Server en het volledig verwijderen van alle aspecten van Tableau Server raadpleegt u [Tableau Server verwijderen](https://help.tableau.com/current/server/nl-nl/uninstall_server.htm).

Voor het upgraden van Tableau Server is het stoppen en opnieuw starten van de server vereist als onderdeel van het upgradeproces. Tijdens dit stoppen/herstarten is Tableau Server niet beschikbaar.