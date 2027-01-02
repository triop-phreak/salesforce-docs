---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 88780d56d8b092f1dd8dd340bc8ecdd94b362aab2fecaf285105f3e4afc646d9
title: isNumberType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isnumbertype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isnumbertype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b8627edd2d8204bb329a8f169be60658e2fb0cbcf120650c4eacd21beb4836e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
