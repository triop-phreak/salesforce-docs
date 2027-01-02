---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23c966111a1b246cfdc07ecaf8bfe943ed307129142dafa0b426c9d7018acc20
title: An error occurred communicating with the server (403)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32409ef49ad83e365e041661883ac488390d1d78d019ec8243136365ff263126
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorized reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which is set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.