---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 013aae5fd053476642509179d4abfc8928abb582298c2d69b52d239f044264d8
title: isLiteralType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cea0bae4a725df87dbcdf79be5b57729e4f9eefb9afb32fbc35fe6385b441fea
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

# isLiteralType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLiteralType(t: Type): Boolean

Returns `true` if the input is the Literal type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLiteralType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALiteralType = "Mariano"
output application/json
---
{
   a: isLiteralType(ALiteralType),
   b: isLiteralType(Boolean)
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
