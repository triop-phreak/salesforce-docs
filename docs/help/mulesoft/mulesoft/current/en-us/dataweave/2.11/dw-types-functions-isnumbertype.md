---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a9777f8a32e38a4eae92309137a68396cf2aaab8a5d8b6c5e021562867ebcdc4
title: isNumberType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-isnumbertype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-isnumbertype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9f78d3edb8568c4de446270993b4e9c7ba377ac463dc1c29fd7931046af71db4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# isNumberType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNumberType(t: Type): Boolean

Returns `true` if the input is the Number type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNumberType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANumber = Number
output application/json
---
{
   a: isNumberType(ANumber),
   b: isNumberType(Number),
   c: isNumberType(String),
}
```

#### Output

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```
