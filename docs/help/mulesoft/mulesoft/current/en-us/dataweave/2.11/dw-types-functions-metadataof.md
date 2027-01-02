---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 36cf590e442e7dff6b5142001c00a2a5ea2ee0d480cf472e029edf02b2424e15
title: metadataOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-metadataof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-metadataof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0017e9260b05298f792fbdb759515c21d54c92efa4ed62f580791da55aa85d4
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
