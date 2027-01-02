---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a752214de06d25ec84bb290d0aefd5870893b771b42ca48e7f52f2128b88f699
title: An error occurred communicating with the server (403)
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88db83b81f2ba2a26768efde74eed2435e84cd49f08189c5cd258ef7e216cadb
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorized reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/v0.0/server-linux/en-us/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which is set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/v0.0/server-linux/en-us/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.