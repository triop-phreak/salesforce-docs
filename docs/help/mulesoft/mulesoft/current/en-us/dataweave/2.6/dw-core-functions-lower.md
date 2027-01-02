---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 60b2619e74b09f6c69d97cf4d2f282736b83b92eebaa6840052a19c9a2336aed
title: lower
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-lower.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-lower
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42852c11471f3080d802b9e22ec8858e089acde290bd8c4742afe68becb91b47
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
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
