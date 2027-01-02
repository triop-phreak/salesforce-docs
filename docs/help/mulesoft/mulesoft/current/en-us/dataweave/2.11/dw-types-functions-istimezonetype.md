---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9fb2e2a85cfde81f958196e3f9f330b04a0d670b9c0bb30972032471f792344
title: isTimeZoneType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-istimezonetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-istimezonetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1fd8b21d02628dbdd1e4b73aa3d69a6e7490013fe2a7e433997015df6c4001c2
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
