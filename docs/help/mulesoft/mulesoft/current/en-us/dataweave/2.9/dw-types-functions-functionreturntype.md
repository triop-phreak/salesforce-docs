---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 754c3d16cb8686cd43d19afda4328bd92b2584a350d490edddade6b3329a6834
title: functionReturnType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 42314bf7f07cc5b54b9806f540201e3dc4dd6774a1bd4f140441c44b2b1a7b2f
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

# functionReturnType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## functionReturnType(t: Type): Type | Null

Returns the type of a function’s return type. This function fails if the input type is not a
Function type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The function type.</p></td></tr></tbody></table>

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
