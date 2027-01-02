---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3d001848acc2fd46c05b709f31e36c505f3c4d90cac488e6e4a0241836ff34b
title: isBinaryType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isbinarytype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isbinarytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 34c4c1ce37d4e310f3c998f73341da1e4760072080615a270e141d12d96e9521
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
