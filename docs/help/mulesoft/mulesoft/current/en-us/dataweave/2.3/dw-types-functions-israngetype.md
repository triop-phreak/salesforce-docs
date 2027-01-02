---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 72b6ef596e5a59be5fa0763fe8775d1443aaa0c185a596ebaa8bad05fa58f552
title: isRangeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-israngetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-israngetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4ba974d5d87576cc88c2f947b400791dfd90d62898a060dee16aeeef8368fd9b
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

# isRangeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isRangeType(Type): Boolean

Returns `true` if the input is the Range type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isRangeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ARange = Range
output application/json
---
{
   a: isRangeType(ARange),
   b: isRangeType(Range),
   c: isRangeType(String),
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
