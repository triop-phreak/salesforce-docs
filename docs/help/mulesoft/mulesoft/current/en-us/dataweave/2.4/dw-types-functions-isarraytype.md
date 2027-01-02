---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6ed30d5085339f002e2e8abd14930ddc40c06cb45b32887bae74229fe6c92d4c
title: isArrayType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isarraytype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isarraytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba1b1465cf393ddae97ef81ee9b8bc96b9ad3be4689a60048af6861ebcb6b459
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

# isArrayType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isArrayType(t: Type): Boolean

Returns `true` if the input type is the Array type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isArrayType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Array<String>
output application/json
---
{
   a: isArrayType(AType),
   b: isArrayType(Boolean),
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
