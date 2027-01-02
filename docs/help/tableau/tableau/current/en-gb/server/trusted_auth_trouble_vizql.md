---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e670464c1b29e156f5fb332a9a58c80cb3bd28e2b9fb644827fd814162dea86f
title: An error occurred communicating with the server (403)
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/en-gb/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fea154fb755b95172364ebb4803a6c295a357d666f1b3035b4d0ed53e36c5459
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorised reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which are set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.