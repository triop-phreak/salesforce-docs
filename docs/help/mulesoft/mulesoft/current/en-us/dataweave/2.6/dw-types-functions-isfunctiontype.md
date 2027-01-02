---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ffbe85541c9e15bd5ebe33ffd0253454d38d4093280cd6b6d0603cf6c94eb936
title: isFunctionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f50d1be21cb78dbbe48b0b2fdad8591946a1f37439d91c88c3e66b2f9739f56f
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
