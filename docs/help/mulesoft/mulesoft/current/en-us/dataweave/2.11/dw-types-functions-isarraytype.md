---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3dd9894f470e0b4bc2b14a9a0c4da56a55b5ee8c31d42f2ca4daee006f578dd1
title: isArrayType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-isarraytype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-isarraytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c594772295111fa32c39c9b11b3e996c55a49712beffd783776899b9a8ad539e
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
