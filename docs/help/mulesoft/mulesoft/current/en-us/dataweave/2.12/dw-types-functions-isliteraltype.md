---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19c5fd0695492f3c4e5dff18a201e3a0f75631b001eb56fa270524f1f742ac52
title: isLiteralType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2b255d389604ba8e3d50f74f003d5d5a4ce2528e0d4336536d5660a569951408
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
