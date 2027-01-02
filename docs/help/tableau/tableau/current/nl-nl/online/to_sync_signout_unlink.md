---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3224f946cab92d6b35ff716e1e6d470b8968a95f75410096bc88550f5d1cb29
title: Het actueel houden van data via Bridge stoppen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa974cfc4a4c382839ed6c723d862aea1714807123065f612baab8161183343
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het actueel houden van data via Bridge stoppen

U kunt het vernieuwen van data via Tableau Bridge stoppen wanneer u Bridge-planningen uitvoert.

Als u stopt met het gebruik van Bridge, worden in weergaven die afhankelijk zijn van databronnen die van Bridge afhankelijk zijn, geen data meer weergegeven. In plaats daarvan worden er lege pagina's gegenereerd.

Verouderde Bridge-schema's ondersteunen geen vernieuwingen voor virtuele verbindingen.

## Het verbindingstype van een vernieuwing wijzigen om Tableau Cloud te gebruiken

Tableau Cloud maakt standaard gebruik van Bridge wanneer een gepubliceerde databron meerdere dataverbindingen heeft. Meervoudige dataverbindingstypen zijn databronnen die minimaal één openbare cloudverbinding en één lokale verbinding hebben. U kunt het verbindingstype van extractvernieuwingen voor Bridge-vernieuwingsplanningen bewerken, zodat Tableau Cloud wordt gebruikt in plaats van Bridge.

Het verbindingstype wijzigen:

1. Klik op het tabblad Verbindingen van de databron op Verbinding bewerken.
    
    ![In de lijst met dataverbindingen wordt een databron met de naam Wereldindicatoren weergegeven.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_network_edit.png)
2. Als u wilt stoppen met het gebruik van Bridge voor het netwerkverbindingstype, kiest u **Tableau Cloud**. Als u Bridge wilt gebruiken voor het verbindingstype, kiest u **Privénetwerk**.
    
    **Opmerking**: u moet alle dataverbindingen die verband houden met de databron, wijzigen in hetzelfde verbindingstype.
    
    ![In het dialoogvenster Dataverbinding bewerken kunt u een dataverbinding bewerken en kiezen tussen Tableau Cloud of een privénetwerk.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_network_edit_private.png)

## Andere artikelen in deze sectie