---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e15f58e9ec1d2622afe23b113b31c6d95cfcd7f460966b061d4a4d5cfb678248
title: isNamespaceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isnamespacetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isnamespacetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 194a3b95d56e3c6492a80949aff1d5ec8010137a7b725c9e37dbc6dbb16ef17a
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
