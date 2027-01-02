---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d900b430b983bede620a57221cf7e9937f0829e1b09eb4f6018234a4354dc56d
title: Sites openen vanuit verbonden clients
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d9d6360f088a8db80ddb893a557913705562eea81b9a5693df778855563cd83
description: Manage direct access to sites from connected Tableau clients.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegang tot sites vanaf verbonden clients

Standaard stelt Tableau Server gebruikers in staat om rechtstreeks vanaf een Tableau-_client_ toegang tot een site te krijgen. Deze toegang is toegestaan nadat de gebruiker bij de eerste aanmelding vanaf de client zijn/haar referenties heeft verstrekt. Een client is in dit geval een Tableau-toepassing of -service die informatie met Tableau Server kan uitwisselen. Voorbeelden van Tableau-clients zijn Tableau Desktop, Tableau Prep Builder en Tableau Mobile.

Tableau Server maakt verbinding met een _client_ mogelijk door middel van een veilig -vernieuwingstoken waarmee een gebruiker op unieke wijze wordt geïdentificeerd wanneer deze zich vanaf de client aanmeldt.