---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 863f49aa9310229a0f282dcc5d037d570717999f85b266680775cc61a8070594
title: isNumberType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isnumbertype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isnumbertype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8744527de7a7c61eaadc21c24d3115f7364353eb70522ed9ba2c1f612e0b5bf6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# isNumberType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNumberType(Type): Boolean

Returns `true` if the input is the Number type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
