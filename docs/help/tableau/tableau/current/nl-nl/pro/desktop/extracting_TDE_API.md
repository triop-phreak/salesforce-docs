---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b680f3cc4bc43d303ba4ff8487d4e359ef6e11b55738a154e5fd1b134002e0c
title: Tableau-extract-API
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aea1b23a6746a1894e350ec1245b95626f00090a6a1b76c5208937176aeb0d2
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Hyper-API

U kunt de Hyper-API van Tableau gebruiken om `.hyper`\-bestanden uit te pakken (ondersteund in Tableau 10.5 en hoger). Met behulp van de Hyper-API kunt u toepassingen bouwen waarmee u data uit die bestanden kunnen invoegen, lezen, bijwerken en verwijderen.

- Zie [Hyper-API-documentatie](https://help.tableau.com/current/api/hyper_api/nl-nl/) voor meer informatie over de Tableau Hyper-API.
- Zie [Extracten upgraden naar .hyper-indeling](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_upgrade.htm) voor meer informatie over de `.hyper`\-notatie.

Als u Tableau 10.5 en hoger gebruikt, kunt u nog steeds de [Upgrade van extract-API 2.0 naar Hyper-API](https://help.tableau.com/current/api/hyper_api/nl-nl/docs/hyper_api_upgrade.html) gebruiken om `.hyper`\-bestanden te maken. Met de Hyper-API hebt u echter meer opties voor het werken met de extractbestanden en verbeterde prestaties.

De Hyper-API draait op Windows, Linux en macOS en ondersteunt meerdere programmeertalen, waaronder C, Java en Python, en .NET (C#).