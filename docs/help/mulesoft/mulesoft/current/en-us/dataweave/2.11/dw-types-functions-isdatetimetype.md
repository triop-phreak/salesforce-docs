---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5c9555f4cf8bf874528fd529af23d5dc9fb3680cc8292a7d04038e656cd40a76
title: isDateTimeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-types-functions-isdatetimetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-types-functions-isdatetimetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 92d381a2236b7ddecffc996927fed299c142cb9255384c1accc8fd1567f03a4f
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
