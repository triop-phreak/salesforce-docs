---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 99d12efa3b7386868083616d51c25d7a0c495f72bb32bcdd5e3c52abee89e589
title: isTimeZoneType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-istimezonetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-istimezonetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4a44b36d0994c3da52bd93c5b0099c458611a524161ff87c088ffc67f3d5ffd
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

# isTimeZoneType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isTimeZoneType(t: Type): Boolean

Returns `true` if the input is the TimeZone type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isTimeZoneType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ATimeZone = TimeZone
output application/json
---
{
   a: isTimeZoneType(ATimeZone),
   b: isTimeZoneType(TimeZone),
   c: isTimeZoneType(String),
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
