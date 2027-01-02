---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c471c34e40ee9143c66d1189838dd921110689b417f5d192558a097f3567d94d
title: isLiteralType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isliteraltype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isliteraltype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60a2a7f0e463d2037d9414cf56423a395e7b4a0cdcabdcfeaab00e741189af11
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

# isLiteralType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLiteralType(t: Type): Boolean

Returns `true` if the input is the Literal type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLiteralType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALiteralType = "Mariano"
output application/json
---
{
   a: isLiteralType(ALiteralType),
   b: isLiteralType(Boolean)
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
