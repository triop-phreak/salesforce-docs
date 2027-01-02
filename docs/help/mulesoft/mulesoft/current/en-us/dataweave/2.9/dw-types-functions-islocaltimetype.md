---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: adfc53a9532fae14b244a5d1340d75842d124d8a81b2081710e5bf1834c3a973
title: isLocalTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-types-functions-islocaltimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-types-functions-islocaltimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14903aea685368c0f8d37cece8990946f62e8416455a6674d55e6b96b08a115d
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

# isLocalTimeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isLocalTimeType(t: Type): Boolean

Returns `true` if the input is the LocalTime type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isLocalTimeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ALocalTime = LocalTime
output application/json
---
{
   a: isLocalTimeType(ALocalTime),
   b: isLocalTimeType(LocalTime),
   c: isLocalTimeType(String),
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
