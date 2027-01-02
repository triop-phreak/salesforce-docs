---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48ad59cc7c7752d5699d54c24c96b674ac5b125d6b90abfe0c336c95633a322a
title: Er is een fout opgetreden tijdens de communicatie met de server (403)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55831db930944f256fa04ba94d6008e2903b3686b6ee784a294b1f5d4e53ea48
description: Resolve the server communication error 403 during trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Er is een fout opgetreden tijdens de communicatie met de server (403)

Als Tableau Server is geconfigureerd voor vertrouwde verificatie, ontvangt u deze foutmelding mogelijk wanneer u een nieuwe weergave in een browser opent en probeert terug te navigeren naar weergaven die u eerder hebt geopend.

Tableau Server biedt bescherming tegen ongeautoriseerd hergebruik van VizQL-sessies via de [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, die standaard is ingesteld op `true`. Omdat Tableau Server is geconfigureerd voor vertrouwde verificatie, hebt u dit beveiligingsniveau mogelijk niet nodig. Om deze optie uit te schakelen, kunt u [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) gebruiken om `vizqlserver.protect_sessions` te veranderen naar `false`. Vanaf 2024.2.0 voorkomt Tableau Server altijd dat VizQL-sessies opnieuw worden gebruikt nadat de oorspronkelijke gebruiker zich heeft afgemeld.