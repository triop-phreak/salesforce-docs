---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: afb1fe04f366709b4b0be19aec08b92977efc0b3588abcb50660be8dec7d5012
title: fromBinary
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-numbers-functions-frombinary.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-numbers-functions-frombinary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 375cebce2c86abef57ecbafdb0998c1bee93154b52d7bbf14cccbd6845e7178d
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

# fromBinary

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromBinary(String): Number

Transforms from a binary number into a decimal number.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>binaryText</code></p></td><td><p>The binary number represented in a <code>String</code>.</p></td></tr></tbody></table>

### Example

This example shows how the `toBinary` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import fromBinary from dw::core::Numbers
output application/json
---
{
    a: fromBinary("-10"),
    b: fromBinary("11111000111010111010110100101011100001001110000011010101100010111101001011100000100010011000011101100101101001111101111010110010010100110010100100000000000000000000000000000000000000000000000000000000000000"),
    c: fromBinary(0),
    d: fromBinary(null),
    e: fromBinary("100"),
}
```

#### Output

```JSON
{
  "a": -2,
  "b": 100000000000000000000000000000000000000000000000000000000000000,
  "c": 0,
  "d": null,
  "e": 4
}
```

## fromBinary(Null): Null

Helper function that enables `fromBinary` to work with null value.
