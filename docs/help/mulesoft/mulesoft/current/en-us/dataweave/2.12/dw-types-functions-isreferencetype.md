---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19991ecfa80f530deb018df3eab5cadc24fdf9c83f9676daace807329bb9acd5
title: isReferenceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isreferencetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isreferencetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eca390b7cc7c198abd030cc429aa61b8c2369e237a3b0fba2d47410aa988725f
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

# isReferenceType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isReferenceType(t: Type): Boolean

Returns `true` if the input type is a Reference type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isReferenceType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
output application/json
import * from dw::core::Types
 type AArray = Array<String> {n: 1}
 type AArray2 = Array<AArray>
 ---
 {
     a: isReferenceType( AArray),
     b: isReferenceType(arrayItem(AArray2)),
     c: isReferenceType(String)
 }
```

#### Output

```Json
{
  "a": false,
  "b": true,
  "c": false
}
```
