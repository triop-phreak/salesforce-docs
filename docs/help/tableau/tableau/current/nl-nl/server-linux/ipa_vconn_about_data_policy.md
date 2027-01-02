---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be3e39e20f83937ccecd1d94e0a7628b4e7c0a30f855ce4e7a433b93e98dad0e
title: Over databeleid
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ee883ebea18b0d27578a7cb6252166cae5520e01d2696561ccb5674d5228d87
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over databeleid

Gebruik een databeleid als u beveiliging op rijniveau wilt toepassen op een of meer tabellen in de virtuele verbinding. Het databeleid is van toepassing op zowel live- als extractverbindingen.

Een databeleid bestaat uit drie hoofdonderdelen:

![Een voorbeeld van de drie onderdelen van databeleid](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconns_policy_components.png)

1. De tabellen waarop het van toepassing is, worden beleidstabellen genoemd. Dit zijn de tabellen die worden gefilterd.
2. De toegewezen kolommen die de relaties tussen tabellen definiëren (bijvoorbeeld tussen rechten- en feitentabellen) en tussen tabelkolommen en beleidskolommen. Een beleidskolom is de kolom die wordt gebruikt om data te filteren.
3. De beleidsvoorwaarde, een expressie of berekening die tijdens de query voor elke rij wordt geëvalueerd. Als dit waar (TRUE) is, wordt de rij in de query weergegeven.

Klik op ![Knop Nieuwe beleidsregel maken](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Create_New_Policy_btn.png) om aan de slag te gaan.

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_rlspolicy.htm)

## Gerelateerde taken

[Over de virtuele verbindingseditor](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_editor.htm)

[Tabellen toevoegen aan de verbinding](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_add_tables.htm)

[Databeleid maken en testen](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_create_data_policy.htm)

Kunt u niet vinden wat u zoekt?

Ga online om [alle Tableau Help](https://www.tableau.com/nl-nl/support/help) te bekijken