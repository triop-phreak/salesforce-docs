---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 696a31e229fc3585a3dda9e4652f03d384cab6e7d0a3275f14abedbca5ecf4b2
title: An error occurred communicating with the server (403)
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9a7b3f228fcb5764e538e8c11b7e760ac6a32cd66221c6cc15703e54012cea5
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorised reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/v0.0/server-linux/en-gb/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which are set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/v0.0/server-linux/en-gb/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.