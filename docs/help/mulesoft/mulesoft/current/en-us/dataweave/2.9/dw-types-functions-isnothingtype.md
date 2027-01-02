---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a0f20ff0e02ad3882a76c0936b8e39fe2549e8cd9ace66df1c42138b2e826cce
title: isNothingType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isnothingtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isnothingtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02c12791eb7ea7f81d4af3081a138cc5c9ef1ef3921fda63dd8eff4822c9b23c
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

# isNothingType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNothingType(t: Type): Boolean

Returns `true` if the input is the Nothing type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNothingType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANothing = Nothing
output application/json
---
{
   a: isNothingType(ANothing),
   b: isNothingType(Nothing),
   c: isNothingType(String),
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
