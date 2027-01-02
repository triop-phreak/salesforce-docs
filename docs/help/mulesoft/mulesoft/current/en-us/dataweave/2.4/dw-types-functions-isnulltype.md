---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c31bd5203f5e8717125d761b1beeb2e42f5a953308cd2aca40e8966c1489245
title: isNullType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isnulltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isnulltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8a9bfbc9f7fc172fbb7f910b0ae1118d2a314baad1b6b2961b101f80a62459e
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

# isNullType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNullType(t: Type): Boolean

Returns `true` if the input is the Null type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
