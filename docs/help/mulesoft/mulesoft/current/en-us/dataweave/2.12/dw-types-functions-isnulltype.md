---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 355f8a1162d0ca4f193889f327c741aad51d3e3315869f80f652fdc994ee9175
title: isNullType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isnulltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isnulltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e47070ff346fd6adc3d57a4f709f74f5a1ffd9403a790416ed8cb1d03d902c69
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
