---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e040e831d015bb39ea5a18144fa3dbc41507e407e2795b25652b66d466762fd5
title: isKeyType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-iskeytype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-iskeytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 920a86c02a87313f5be9f68dd0a0214573bbdd37929362f4fd6d2014878f76d5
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

# isKeyType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isKeyType(t: Type): Boolean

Returns `true` if the input is the Key type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isKeyType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AKey = Key
output application/json
---
{
   a: isKeyType(AKey),
   b: isKeyType(Key),
   c: isKeyType(Boolean),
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
