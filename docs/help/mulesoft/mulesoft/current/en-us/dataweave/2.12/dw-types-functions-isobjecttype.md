---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9a6c7bedc1ebedc9a0b71e064a63c71ca28684a4dd6f84046898777bae82728a
title: isObjectType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isobjecttype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isobjecttype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ed15b358f162b89871d113befa21419254761ad416fdd13d10ce22bf06372098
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

# isObjectType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isObjectType(t: Type): Boolean

Returns `true` if the input is the Object type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isObjectType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String}
output application/json
---
{
   a: isObjectType(AType),
   b: isObjectType(Boolean),
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
