---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: adb39e5752f3f6deff6cd2d79c8abc639dd5043f23ed58a01d8051b6c814f284
title: lower
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-lower.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-lower
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 097d6a414f46f7ab5c3ced24a2e418ec7d0ea3ebf2ddcd2fb99175e7f1665d63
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
