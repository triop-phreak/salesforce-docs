---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a716c2228c20c1ebaa26886c0a1ef0c5c8867ef172fc08f3a27a7e8b8532370f
title: upper
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-core-functions-upper.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-core-functions-upper
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a382c20079035998d1be4167886423527c8cac5bd3a0438787c25c73fa37019f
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

# upper

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## upper(text: String): String

Returns the provided string in uppercase characters.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The string to convert to uppercase.</p></td></tr></tbody></table>

### Example

This example converts lowercase characters to uppercase.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ "name" : upper("mulesoft") }
```

#### Output

```JSON
{ "name": "MULESOFT" }
```

## upper(value: Null): Null

Helper function that enables `upper` to work with a `null` value.
