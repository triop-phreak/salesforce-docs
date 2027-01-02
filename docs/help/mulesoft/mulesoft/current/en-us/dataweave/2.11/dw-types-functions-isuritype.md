---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a2660cc39108bd051bbb8b667858c2cb69678b65ff0c2d98a71c9b926d736cb
title: isUriType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 046f561ad2510dc0f79984f6844c276347885b4a8101dfe96673809345d96d46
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

# isUriType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isUriType(t: Type): Boolean

Returns `true` if the input is the Uri type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isUriType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AUri = Uri
output application/json
---
{
   a: isUriType(AUri),
   b: isUriType(Uri),
   c: isUriType(String),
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
