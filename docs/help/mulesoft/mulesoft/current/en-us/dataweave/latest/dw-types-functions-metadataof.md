---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 686e633ff9e37e54b5b7d363e30b03ae937211e225675b5fecab8ebdbe83e1af
title: metadataOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-metadataof.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-metadataof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 31e10868f97af2b0bf4cdc72aff0ebf5f417356aac8abb4f15f098c5aa3ab1c7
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
