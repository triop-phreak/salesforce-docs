---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e008be772041b0303f564c565f8159986593f9057e5da3602a295c24c7287f5
title: Er is een fout opgetreden tijdens de communicatie met de server (403)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de59ee937e86dab9f84595ce6224de89f2ec07217ae8492216ce31857caac51a
description: Resolve the server communication error 403 during trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Er is een fout opgetreden tijdens de communicatie met de server (403)

Als Tableau Server is geconfigureerd voor vertrouwde verificatie, ontvangt u deze foutmelding mogelijk wanneer u een nieuwe weergave in een browser opent en probeert terug te navigeren naar weergaven die u eerder hebt geopend.

Tableau Server biedt bescherming tegen ongeautoriseerd hergebruik van VizQL-sessies via de [tsm configuration set-opties](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, die standaard is ingesteld op `true`. Omdat Tableau Server is geconfigureerd voor vertrouwde verificatie, hebt u dit beveiligingsniveau mogelijk niet nodig. Om deze optie uit te schakelen, kunt u [tsm configuration set-opties](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm) gebruiken om `vizqlserver.protect_sessions` te veranderen naar `false`. Vanaf 2024.2.0 voorkomt Tableau Server altijd dat VizQL-sessies opnieuw worden gebruikt nadat de oorspronkelijke gebruiker zich heeft afgemeld.