---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c026afb17fa7b9203425b6e344873c716897f4e233833b04af6aab9990460a3
title: fromRadixNumber
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-numbers-functions-fromradixnumber.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-numbers-functions-fromradixnumber
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26f1af4f4363e57f9d8cff502649cf443fa6ee7f3b5144c5bfdac9a1b7152c7f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
---

# fromRadixNumber

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## fromRadixNumber(numberStr: String, radix: Number): Number

Transforms a number in the specified radix into decimal number

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>numberText</code></p></td><td><p>The number text.</p></td></tr><tr><td><p><code>radix</code></p></td><td><p>The radix number.</p></td></tr></tbody></table>

### Example

This example shows how the `fromRadixNumber` behaves under different inputs.

#### Source

```DataWeave
%dw 2.0
import fromRadixNumber from dw::core::Numbers
output application/json
---
{
    a: fromRadixNumber("10", 2),
    b: fromRadixNumber("FF", 16)
}
```

#### Output

```JSON
{
  "a": 2,
  "b": 255
}
```
