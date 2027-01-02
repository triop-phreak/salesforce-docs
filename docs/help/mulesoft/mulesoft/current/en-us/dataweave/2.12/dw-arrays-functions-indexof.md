---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e7f3ec50eccefa1e4e2f20d26627ba8a5f865baec34a9995b22de988720c69e1
title: indexOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-arrays-functions-indexof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-arrays-functions-indexof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 35b96072215b764d14f01d7dbd97e44ec082ddf1f4a10d3f6a288873800b0908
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

# indexOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## indexOf<T>(array: Array<T>, toFind: T): Number

Returns the index of the first occurrence of an element within the array. If the value is not found,
the function returns `-1`.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements.</p></td></tr><tr><td><p><code>toFind</code></p></td><td><p>The element to find.</p></td></tr></tbody></table>

### Example

This example returns the index of the matching value from the input array. The index of `"Julian"`
is `2`.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var users = ["Mariano", "Leandro", "Julian"]
---
indexOf(users, "Julian")
```

#### Output

```json
2
```
