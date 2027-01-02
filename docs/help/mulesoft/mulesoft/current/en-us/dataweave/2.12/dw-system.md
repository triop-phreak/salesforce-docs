---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1029511bd853ae6d1b3a0c23313ce1066976043e3479cd5f05194e5d41b8ba37
title: System (dw::System)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-system.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-system
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9510649ab79518ae872fdcef053ce95776f53c2a9aeac7b66250ff569a5e9390
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# System (dw::System)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module contains functions that allow you to interact with the underlying system.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::System` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.12/dw-system-functions-envvar">envVar</a></p></td><td><p>Returns an environment variable with the specified name or <code>null</code> if the environment variable is not defined.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.12/dw-system-functions-envvars">envVars</a></p></td><td><p>Returns all the environment variables defined in the host system as an array of strings.</p></td></tr></tbody></table>
