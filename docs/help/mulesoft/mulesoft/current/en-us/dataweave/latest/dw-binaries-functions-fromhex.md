---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9abcbaa65db8549f4445469e4fb380de7ddd7825a8353bf854311b9c7ccdd2d
title: fromHex
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-binaries-functions-fromhex.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-binaries-functions-fromhex
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 69f8b61c88bd2999595cd4b6ee06a6d877f15fe2b4298e05b61ca5787f2b7a34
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

# fromHex

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromHex(hexString: String): Binary

Transforms a hexadecimal string into a binary.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>hexString</code></p></td><td><p>A hexadecimal string to transform.</p></td></tr></tbody></table>

### Example

This example transforms a hexadecimal string to "Mule". To make the resulting type clear, it outputs
data in the `application/dw` format.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Binaries
output application/dw
---
{ "hexToBinary": fromHex("4D756C65") }
```

#### Output

```JSON
{
   hexToBinary: "TXVsZQ==" as Binary {base: "64"}
}
```
