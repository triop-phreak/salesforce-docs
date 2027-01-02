---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4cb7781b963e45df768ae19ecb422e2e1166a51fd562eb72b8d20cf805aba0c5
title: startsWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-core-functions-startswith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-core-functions-startswith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba97c2f2560a95f6ccb8f6fc8af0a73d8512f6788f719c56e44919d7373e03cb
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

# startsWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## startsWith(text: String, prefix: String): Boolean

Returns `true` or `false` depending on whether the input string starts with a matching prefix.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The input string.</p></td></tr><tr><td><p><code>prefix</code></p></td><td><p>A string that identifies the prefix.</p></td></tr></tbody></table>

### Example

This example indicates whether the strings start with a given prefix. Note that you can use the
`startsWith(text,prefix)` or `text startsWith(prefix)` notation (for example,
`startsWith("Mari","Mar")` or `"Mari" startsWith("Mar")`).

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ "Mari" startsWith("Mar"), "Mari" startsWith("Em") ]
```

#### Output

```JSON
[ true, false ]
```

## startsWith(text: Null, prefix: Any): false

Helper function that enables `startsWith` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
