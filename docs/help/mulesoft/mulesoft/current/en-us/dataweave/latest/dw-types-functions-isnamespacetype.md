---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a58ad30c1be0bf1f39b0c467394f7b589c31762adf9ffd2da374af7a1a8196da
title: isNamespaceType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isnamespacetype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isnamespacetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9bd563de375a560c96a41d0f0325bc940b9b366e9a26b25817bbfeaa2d85abe
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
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
