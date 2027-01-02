---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ac2f9f7d8d21407b5447e72edf6b32f34c8921072645d193e64fef6a9122fff
title: An error occurred communicating with the server (403)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/en-us/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e8431e89c995b292d655cfc29b5a3e64160a6cdae8a6f92eff74d654f53b8e2
description: Resolve the server communication error 403 during trusted authentication.
---
[Skip to main content](#main-content)

# An error occurred communicating with the server (403)

If Tableau Server is configured for trusted authentication, you may receive this error after opening a new view in a browser and attempting to navigate back to views you'd opened earlier.

Tableau Server provides protection against unauthorized reuse of VizQL sessions through the [tsm configuration set Options](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, which is set to `true` by default. Because Tableau Server is configured for trusted authentication, you might not need this level of protection. To disable this option, you can use [tsm configuration set Options](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm) to change `vizqlserver.protect_sessions` to `false`. Beginning in 2024.2.0, Tableau Server always prevents VizQL sessions from being reused after the original user signs out.