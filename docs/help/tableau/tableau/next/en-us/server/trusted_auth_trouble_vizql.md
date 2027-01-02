---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0b8fdb526867368614502ab6afa04e05a68e17fa9ce1898a30329ef8ff620cf
title: An error occurred communicating with the server (403)
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c11da4fa5bdf14d446054b2db353872201e0c46a5d4a23a45802f038c7dc5424
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorized reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/v0.0/server/en-us/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which is set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/v0.0/server/en-us/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.