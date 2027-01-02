---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d2eacad4112d95fd667624b89a1a6e1e0f81eeb2666405d6513cb469afca7f20
title: isIntersectionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isintersectiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isintersectiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2dc56c3724eb4ccbd8faa0d43bcecec4fe0175a55d2facc9e8f3d371cf8ca5f9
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
