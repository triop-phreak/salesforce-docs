---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b29ee304db91a3f262dffd2f881431766a51dc1cca5c3b3f9ce67d4345c703b1
title: isBinaryType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isbinarytype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isbinarytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c47b042fa25e054bb8a68388cffa569a6f9eec6eb7f863e388b9a6db39a0b09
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
