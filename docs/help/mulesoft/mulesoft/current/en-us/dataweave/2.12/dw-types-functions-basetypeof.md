---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42db12b29674937b73d7885d351af6b0d239890ab4d793bbdc3a21663b4ccc04
title: baseTypeOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-basetypeof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-basetypeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d33f242418d429af007794381c27752b1580cb596339d78b4e33d8925ff769e2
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

# baseTypeOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## baseTypeOf(t: Type): Type

Returns an the base type of the given type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `baseTypeOf` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String {format: "YYYY-MM-dd"}
output application/json
---
{
   a: baseTypeOf(AType)
}
```

#### Output

```Json
{
  "a": "String"
}
```
