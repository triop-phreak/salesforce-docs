---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e75ce2753f73b41b8eb430fff7a847c7820564a172df9b850d04238480b3045f
title: isBooleanType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isbooleantype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isbooleantype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2e6f2152b63a99fbb5563b9bfe051b75da6e1bc7a24598976d2c8020fc151c19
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

# isBooleanType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isBooleanType(t: Type): Boolean

Returns `true` if the input is the Boolean type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isBooleanType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ABoolean = Boolean
output application/json
---
{
   a: isBooleanType(ABoolean),
   b: isBooleanType(Boolean),
   c: isBooleanType(String),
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
