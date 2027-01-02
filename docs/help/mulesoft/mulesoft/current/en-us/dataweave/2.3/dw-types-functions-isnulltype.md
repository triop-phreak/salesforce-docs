---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 74764d0fd41af88553777eeb9db0db056b49a5f1e7d4b50072c7ea08d7474970
title: isNullType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isnulltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isnulltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aed4b2a93047442a4490ccfe9a1e2d41883d861436e951c9a317486f933e071b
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

# isNullType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNullType(Type): Boolean

Returns `true` if the input is the Null type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNullType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANull = Null
output application/json
---
{
   a: isNullType(ANull),
   b: isNullType(Null),
   c: isNullType(String),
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
