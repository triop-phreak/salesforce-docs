---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4511fc3370afb0cdee436b686bdb627e1d83e21f7a3627660e7e2b0b839d68e3
title: isLocalTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-islocaltimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-islocaltimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 96fa9789ff9ef267ab0da7393a62fc1718967c125d3b7936189b14fa38220a06
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
