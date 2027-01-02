---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb40d0d69f20bbdb0226a0bb2c8f419d91f9834f847db8eb70b88dc248a46943
title: isFunctionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54b7ce5cf0f28ed3f55deb4f200978b13601b06031efd4d2772aaefa41e7e78a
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

# isFunctionType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isFunctionType(t: Type): Boolean

Returns `true` if the input is the Function type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isFunctionType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AFunction = (String) -> String
output application/json
---
{
   a: isFunctionType(AFunction),
   b: isFunctionType(Boolean)
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
