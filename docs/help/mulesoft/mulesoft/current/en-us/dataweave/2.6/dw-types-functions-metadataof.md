---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f0127d57af7a6c38739a8c0c5d0b52a973bae3d2ef95975161ca2cae53953bcf
title: metadataOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-metadataof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-metadataof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10082cd74fc6e1078fd430ce138bb5a9e13a6068ef0fe3aa0c955003d8e7912a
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

# metadataOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## metadataOf(t: Type): Object

Returns metadata that is attached to the given type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `metadataOf` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String {format: "YYYY-MM-dd"}
output application/json
---
{
   a: metadataOf(AType)
}
```

#### Output

```Json
{
  "a": {"format": "YYYY-MM-dd"}
}
```
