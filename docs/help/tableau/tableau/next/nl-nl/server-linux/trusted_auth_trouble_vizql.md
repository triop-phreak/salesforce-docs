---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d88563d5791d1a0f530f1aac706ba616fc0115d0b3ba9a081dcce13173c4669
title: Er is een fout opgetreden tijdens de communicatie met de server (403)
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7fd8a40f85143bc4721cbf3381b3f415001ad4876c79c8ed74658ab4d6458f5
description: Resolve the server communication error 403 during trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Er is een fout opgetreden tijdens de communicatie met de server (403)

Als Tableau Server is geconfigureerd voor vertrouwde verificatie, ontvangt u deze foutmelding mogelijk wanneer u een nieuwe weergave in een browser opent en probeert terug te navigeren naar weergaven die u eerder hebt geopend.

Tableau Server biedt bescherming tegen ongeautoriseerd hergebruik van VizQL-sessies via de [tsm configuration set-opties](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, die standaard is ingesteld op `true`. Omdat Tableau Server is geconfigureerd voor vertrouwde verificatie, hebt u dit beveiligingsniveau mogelijk niet nodig. Om deze optie uit te schakelen, kunt u [tsm configuration set-opties](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration-set_tsm.htm) gebruiken om `vizqlserver.protect_sessions` te veranderen naar `false`. Vanaf 2024.2.0 voorkomt Tableau Server altijd dat VizQL-sessies opnieuw worden gebruikt nadat de oorspronkelijke gebruiker zich heeft afgemeld.