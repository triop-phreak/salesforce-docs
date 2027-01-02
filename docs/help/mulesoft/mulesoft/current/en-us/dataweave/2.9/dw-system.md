---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 451b1b6c34e4a3ba8fdffac5e934eea4b76a2d8f8c61e007aff85c4b247de6ab
title: System (dw::System)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-system.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-system
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d65019b8db3171753f2522f3b8dcb0ca579d1ec5ce5360a3e0f079d9599dc37c
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# System (dw::System)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module contains functions that allow you to interact with the underlying system.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::System` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.9/dw-system-functions-envvar">envVar</a></p></td><td><p>Returns an environment variable with the specified name or <code>null</code> if the environment variable is not defined.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.9/dw-system-functions-envvars">envVars</a></p></td><td><p>Returns all the environment variables defined in the host system as an array of strings.</p></td></tr></tbody></table>
