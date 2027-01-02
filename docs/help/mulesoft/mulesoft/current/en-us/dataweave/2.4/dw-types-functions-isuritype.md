---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8c90f114fdc6e6252b1cc42973eb25e1bde2cc0d1fea5b1d223b9cbd2edfa54
title: isUriType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isuritype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isuritype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1e059de32fe5f00ae7ebad259b885b4b6874088b398f40499f226f55492d8780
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
