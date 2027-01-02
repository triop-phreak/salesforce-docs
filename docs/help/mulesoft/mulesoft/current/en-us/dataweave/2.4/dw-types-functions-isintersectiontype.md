---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ac227a868bdda90737670b77a2f3d3ce158e322c226d998a182cab7c176474f
title: isIntersectionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isintersectiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isintersectiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a02dccb330eb5d19b9317321c5ea1d3c82bcbe227c723e1e64e703f819262a87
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

# isIntersectionType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isIntersectionType(t: Type): Boolean

Returns `true` if the input type is the Intersection type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isIntersectionType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String} & {age: Number}
output application/json
---
{
   a: isIntersectionType(AType),
   b: isIntersectionType(Boolean),
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
