---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 20fe37cc3496fae77ba45b16f17be4d7d80a0a5d455759930b6cd05a7a4292da
title: baseTypeOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-basetypeof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-basetypeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e11a377034d9021335566ab8e8a177fe81c8eedbc92b11401d9ef830e7837461
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# baseTypeOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## baseTypeOf(t: Type): Type

Returns an the base type of the given type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `baseTypeOf` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String {format: "YYYY-MM-dd"}
output application/json
---
{
   a: baseTypeOf(AType)
}
```

#### Output

```Json
{
  "a": "String"
}
```
