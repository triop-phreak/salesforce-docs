---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d871d21fa524c05b1addf75233b0348ed47bc66fc5fdbda806c819430d3479c9
title: isRangeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-israngetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-israngetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1c1d0846888545210a72aea0855e350404c32003f8345f5c3d5d3ae5273cfc58
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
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
