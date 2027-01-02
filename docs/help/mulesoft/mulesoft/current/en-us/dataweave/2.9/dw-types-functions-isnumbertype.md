---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d7f181f3fa0a2648e02e8d961ea0dd0ae23b96268e71f0e2b9fe06176cdbbb23
title: isNumberType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isnumbertype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isnumbertype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5583c4509178dd853a3d40468fb0e2b1e39cc265f1b26b2f3f2beb815b095f8f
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

# isNumberType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNumberType(t: Type): Boolean

Returns `true` if the input is the Number type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNumberType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANumber = Number
output application/json
---
{
   a: isNumberType(ANumber),
   b: isNumberType(Number),
   c: isNumberType(String),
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
