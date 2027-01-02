---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c3f093323c8c5aa1d71d606820388dee56a867e7843e50c155aafe7988826818
title: System (dw::System)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-system.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-system
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 00cb67d3039ded0849de8f307721fcfaf3b09b51ca764779d63d8608b0204029
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# System (dw::System)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module contains functions that allow you to interact with the underlying system.

To use this module, you must import it to your DataWeave code, for example, by adding the line
`import * from dw::System` to the header of your DataWeave script.

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-system-functions-envvar">envVar</a></p></td><td><p>Returns an environment variable with the specified name or <code>null</code> if the environment variable is not defined.</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/dataweave/2.11/dw-system-functions-envvars">envVars</a></p></td><td><p>Returns all the environment variables defined in the host system as an array of strings.</p></td></tr></tbody></table>
