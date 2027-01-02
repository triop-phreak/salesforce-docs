---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d87e9fb0d74ca95c075d9e81c1b4b50f31cdee5f16919fa4fd1ad12bc4a0a68c
title: isBooleanType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isbooleantype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isbooleantype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 935df222f46697268ce3904bc86e4fc55480c10bedf9147b0f650ec7bd547150
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.4"
latest: false
---
---
product: DataWeave
version: 2.4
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
