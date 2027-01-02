---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e4425324ebd39451d35c0c7c524f4a7309dc0d731244641db2a7e63813089112
title: isRangeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-israngetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-israngetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48236e0452461fe58b8550f03b42f50f1f7fc66ae2762429e0624e7993e4650a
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
