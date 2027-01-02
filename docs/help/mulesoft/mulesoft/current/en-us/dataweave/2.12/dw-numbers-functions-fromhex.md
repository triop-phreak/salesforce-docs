---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b4f5bb47450e3e3f1e9ed71809b27a0520e0dbb1b662cf63305e4ea0d192ed40
title: fromHex
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-numbers-functions-fromhex.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-numbers-functions-fromhex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa9687e5a436bf97de0c2868c143a5a34098a9079e18d118d3fb5fa7448d4b75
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

# fromHex

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromHex(hexText: String): Number

Transforms a hexadecimal number into decimal number.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>hexText</code></p></td><td><p>The hexadecimal number represented in a <code>String</code>.</p></td></tr></tbody></table>

### Example

This example shows how the `toBinary` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import fromHex from dw::core::Numbers
output application/json
---
{
    a: fromHex("-1"),
    b: fromHex("3e3aeb4ae1383562f4b82261d969f7ac94ca4000000000000000"),
    c: fromHex(0),
    d: fromHex(null),
    e: fromHex("f"),
}
```

#### Output

```JSON
{
  "a": -1,
  "b": 100000000000000000000000000000000000000000000000000000000000000,
  "c": 0,
  "d": null,
  "e": 15
}
```

## fromHex(hexText: Null): Null

Helper function that enables `fromHex` to work with null value.

_Introduced in DataWeave version 2.2.0._
