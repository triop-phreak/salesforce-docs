---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8983722398fa11878bbc945f04d9e35899f1b4dae3c0919768207d8e4aaa0c8
title: isNamespaceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isnamespacetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isnamespacetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e8daafdcb9f7b5b1cefae6a6ff097df50e6ae80bf294355eeaba580719424e9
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
