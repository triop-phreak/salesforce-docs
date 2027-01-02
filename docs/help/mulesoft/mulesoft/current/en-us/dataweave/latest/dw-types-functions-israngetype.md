---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d546f2765cd9f377d62b1ad9dee2451a22518751d7b2976474b5a4d4d74e58c7
title: isRangeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-israngetype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-israngetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: daccf375a808a8a1bb20a40a20a72ade60b0ae808cd5a54b04d0336993b5184c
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

# isRangeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isRangeType(t: Type): Boolean

Returns `true` if the input is the Range type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isRangeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ARange = Range
output application/json
---
{
   a: isRangeType(ARange),
   b: isRangeType(Range),
   c: isRangeType(String),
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
