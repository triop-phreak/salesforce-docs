---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5a8c5685bdc975330d979e0e7c3ec6a2ce25b9d8bc4b86b6c6d1abe4a1f578b9
title: isNullType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isnulltype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isnulltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 126db0f04ea363412653b39de8008f1d20c7038c3dfa91a2954870a1993437aa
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

# isNullType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNullType(t: Type): Boolean

Returns `true` if the input is the Null type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNullType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANull = Null
output application/json
---
{
   a: isNullType(ANull),
   b: isNullType(Null),
   c: isNullType(String),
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
