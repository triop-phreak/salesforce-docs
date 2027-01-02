---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8023df536d3997bbca7a967035bfaa020a0f5faed0bd325ffc6029b23eb2dc02
title: isReferenceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isreferencetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isreferencetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc2e3801c7d24e66c2cac3aebba282cd0fb02a1ec1f6fbfad4705d504b60d7ad
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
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
