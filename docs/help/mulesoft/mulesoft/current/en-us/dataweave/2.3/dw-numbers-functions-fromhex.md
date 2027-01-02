---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c263778a7e59968cf1307cdafa1e21bb1d50ee4c1a69269c5c25aef0a2bf464a
title: fromHex
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-numbers-functions-fromhex.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-numbers-functions-fromhex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: da1ba54e3716ba25981243f3598f1ee153b5633fa2c9b03b95ada1b0809e24ff
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# fromHex

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromHex(String): Number

Transforms a hexadecimal number into decimal number.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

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

## fromHex(Null): Null

Helper function that enables `fromHex` to work with null value.
