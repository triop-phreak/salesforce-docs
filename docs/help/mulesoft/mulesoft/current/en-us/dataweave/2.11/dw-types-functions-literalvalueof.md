---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f88284764d710b0d4e3fed717584a234397d81447e8223d2d788492788526ac4
title: literalValueOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-literalvalueof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-literalvalueof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9039c6e760981ec82956603d60436a2a0ef77dadcb52c081879785e0cada86c1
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
