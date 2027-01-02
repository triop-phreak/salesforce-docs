---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a542c6cec5338f0e6e8a009271df639e1ac87e8ef26d34541170ba680283104c
title: isDateTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isdatetimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isdatetimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba86afc818432448d60a35965bc7b2a47b7041d3e599fbf00601c448e106e989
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

# isDateTimeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isDateTimeType(t: Type): Boolean

Returns `true` if the input is the DateTime type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isDateTimeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ADateTime = DateTime
output application/json
---
{
   a: isDateTimeType(ADateTime),
   b: isDateTimeType(DateTime),
   c: isDateTimeType(String),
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
