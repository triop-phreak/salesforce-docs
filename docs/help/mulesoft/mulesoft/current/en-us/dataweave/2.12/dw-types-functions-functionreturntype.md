---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd93cbbab759f36cf92e34b65338b1e5d6c0041ee6fa369a25adf2c3187f2fe9
title: functionReturnType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-functionreturntype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-functionreturntype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 857649f1a93d69787ae438243afb51c19675ce0a0e665f7fc15fdb77b47c895d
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
