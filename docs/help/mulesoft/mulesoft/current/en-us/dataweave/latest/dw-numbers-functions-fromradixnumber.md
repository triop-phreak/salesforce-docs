---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f069f61a28b0e67d12bc44f11ccc5693e7296d83d11f6bf5aca232704fe7a069
title: fromRadixNumber
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-numbers-functions-fromradixnumber.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-numbers-functions-fromradixnumber
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 58f12abf0d29b1a5b889116bacc13affc03d309064b0ba4f004775ef907392d3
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
