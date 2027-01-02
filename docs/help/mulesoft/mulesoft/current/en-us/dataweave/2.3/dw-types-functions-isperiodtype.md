---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 00c485f9a9c1f57a90dffe03185975f18644139d69cc15977e78e091d426b70b
title: isPeriodType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isperiodtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isperiodtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81359ac656e61fb4d90cdccb5002fa7c5529333590964dcfdc11fb8b356c04cb
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# isPeriodType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isPeriodType(Type): Boolean

Returns `true` if the input is the Period type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isPeriodType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type APeriod = Period
output application/json
---
{
   a: isPeriodType(APeriod),
   b: isPeriodType(Period),
   c: isPeriodType(String),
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
