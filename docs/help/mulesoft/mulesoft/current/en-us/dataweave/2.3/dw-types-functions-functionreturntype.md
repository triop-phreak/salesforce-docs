---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6355f838f9edea7339c723682a05db41e7d5e868f0bd12b2de4d8baf3dcb3ec1
title: functionReturnType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74dbd4b60432f08e041af89a454ecbcb31dc89e6ea3b4af5e1d47157c329962e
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

# functionReturnType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## functionReturnType(Type): Type | Null

Returns the type of a function’s return type. This function fails if the input type is not a
Function type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The function type.</p></td></tr></tbody></table>

### Example

This example shows how `functionReturnType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
output application/json
import * from dw::core::Types
type AFunction = (String, Number) -> Number
type AFunction2 = () -> Number
---
{
    a: functionReturnType(AFunction),
    b: functionReturnType(AFunction2)
}
```

#### Output

```Json
 {
    "a": "Number",
    "b": "Number"
  }
```
