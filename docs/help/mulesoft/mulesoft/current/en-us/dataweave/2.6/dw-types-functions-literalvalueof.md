---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2cfce70ebcb97b0e3e483bfc79483c2c5e65e98f55df0d5d607d24cc2a957085
title: literalValueOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-literalvalueof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-literalvalueof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe7c683a7e843cc0624dfbb704879f88ca8ecce1d109263a56c74b393611283f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# literalValueOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## literalValueOf(t: Type): String | Number | Boolean

Returns the value of an input belongs to the Literal type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `literalValueOf` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = "Mariano"
output application/json
---
{
   a: literalValueOf(AType)
}
```

#### Output

```Json
{
  "a": "Mariano"
}
```
