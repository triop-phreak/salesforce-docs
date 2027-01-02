---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d57c4e5e2be2705fd8e2eb06e558390b03624f51d065443cd16ca4aee0c245e
title: isUriType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c616a0937c2715647981128a1e9de60627e96cc8392b4e7b67444fe4f3fe69f3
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
