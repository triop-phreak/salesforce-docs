---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 052f3c384b2b1d348dec26c853c5ee61dd09a9d96c08ce4d105ad2d969012e28
title: isBinaryType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isbinarytype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isbinarytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 965fc280fbc89fec2473982033a228322eebbc3b28a7de10b8451f9fa42e86e7
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# isBinaryType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isBinaryType(t: Type): Boolean

Returns `true` if the input is the Binary type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isBinaryType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ABinary = Binary
output application/json
---
{
   a: isBinaryType(ABinary),
   b: isBinaryType(Binary),
   c: isBinaryType(String),
}
```

#### Output

```Json
{
  "a": true,
  "b": true,
  "c": false
}
```
