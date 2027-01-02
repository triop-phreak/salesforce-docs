---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2466e26aeb68a10f961fc7eef37a6514e05dbcb8110d095cb7e6b718b2c2fa56
title: An error occurred communicating with the server (403)
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce487ef8738b49afe7197a13a8b30375742cfba14ec1106480eb31b2662a9d10
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorised reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which are set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.