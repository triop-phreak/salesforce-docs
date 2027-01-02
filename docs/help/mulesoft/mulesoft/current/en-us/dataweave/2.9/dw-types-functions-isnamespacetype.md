---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c20b50ee78e5514ac19651267200de87f490bb479d86693550fdd0eef7b0a72
title: isNamespaceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isnamespacetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isnamespacetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f08bf1f3cd8ddb0eba4c142c26a7258c1cb24fb391664d1cab7f1f7fdbec8e7e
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

# isNamespaceType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNamespaceType(t: Type): Boolean

Returns `true` if the input is the Namespace type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNamespaceType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANamespace = Namespace
output application/json
---
{
   a: isNamespaceType(ANamespace),
   b: isNamespaceType(Namespace),
   c: isNamespaceType(String),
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
