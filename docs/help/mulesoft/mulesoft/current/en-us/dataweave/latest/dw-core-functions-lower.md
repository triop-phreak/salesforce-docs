---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 64ffeab07924e821346f29b32029fadd4aa8c3edba77e49e60b3aba807a9c13d
title: lower
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-lower.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-lower
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 53ccbb8ed01a263ebaa3de4dbd485a21e5157c981f9c81b593dcb99f95efd142
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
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
