---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e622c75b97e64cf4d2f87dcedfb6a3f9647f8c5714bb733e336f698d30c9cbf8
title: isBooleanType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-isbooleantype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-isbooleantype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88dc5cfc8480c55cf0553c1493f470cb24419449f0ab297bbd77ee791f10729f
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
