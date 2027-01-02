---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a78f0c89ff4dee4de4f611d0b86c182f8b5097eb7d0e25fb7f5f60e869904c76
title: An error occurred communicating with the server (403)
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7432b0091cc0d594c08fcd607bb848eb6ff3fe0de69de7ab8a9709195340587
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorised reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/v0.0/server/en-gb/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which are set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/v0.0/server/en-gb/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.