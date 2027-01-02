---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 290696761edf20083c5f3a6d5df72b2115ea66431b21ec7771e4df5bf96f1a43
title: lower
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-core-functions-lower.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-core-functions-lower
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9fc901862d6104ac126adb598c7d7135ea756c4c13775225b92fe914b5e8c230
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

# lower

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## lower(text: String): String

Returns the provided string in lowercase characters.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr></tbody></table>

### Example

This example converts uppercase characters to lower-case.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "name" : lower("MULESOFT") }
```

#### Output

```JSON
{ "name": "mulesoft" }
```

## lower(value: Null): Null

Helper function that enables `lower` to work with a `null` value.
