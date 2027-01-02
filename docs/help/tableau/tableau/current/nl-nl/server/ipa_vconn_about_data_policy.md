---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35ded3cfae83ae43ef1e132a5b44fa07539a8f558e488051c2ea138dbeae9031
title: Over databeleid
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4fc4f1f11025ebdb5e9330784210fe352587d36354bd5e282b4bae1e472c654
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over databeleid

Gebruik een databeleid als u beveiliging op rijniveau wilt toepassen op een of meer tabellen in de virtuele verbinding. Het databeleid is van toepassing op zowel live- als extractverbindingen.

Een databeleid bestaat uit drie hoofdonderdelen:

![Een voorbeeld van de drie onderdelen van databeleid](/tableau/current/nl-nl/server/nl-nl/Img/ipa_vconns_policy_components.png)

1. De tabellen waarop het van toepassing is, worden beleidstabellen genoemd. Dit zijn de tabellen die worden gefilterd.
2. De toegewezen kolommen die de relaties tussen tabellen definiëren (bijvoorbeeld tussen rechten- en feitentabellen) en tussen tabelkolommen en beleidskolommen. Een beleidskolom is de kolom die wordt gebruikt om data te filteren.
3. De beleidsvoorwaarde, een expressie of berekening die tijdens de query voor elke rij wordt geëvalueerd. Als dit waar (TRUE) is, wordt de rij in de query weergegeven.

Klik op ![Knop Nieuwe beleidsregel maken](/tableau/current/nl-nl/server/nl-nl/Img/ipa_Create_New_Policy_btn.png) om aan de slag te gaan.

[Volledige onderwerp lezen](https://help.tableau.com/current/server/nl-nl/dm_vconn_create_rlspolicy.htm)

## Gerelateerde taken

[Over de virtuele verbindingseditor](https://help.tableau.com/current/server/nl-nl/ipa_vconn_about_editor.htm)

[Tabellen toevoegen aan de verbinding](https://help.tableau.com/current/server/nl-nl/ipa_vconn_add_tables.htm)

[Databeleid maken en testen](https://help.tableau.com/current/server/nl-nl/ipa_vconn_create_data_policy.htm)

Kunt u niet vinden wat u zoekt?

Ga online om [alle Tableau Help](https://www.tableau.com/nl-nl/support/help) te bekijken