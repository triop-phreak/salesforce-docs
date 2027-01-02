---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8108c47152191e9cde4cf9f72c1a4b40723105f402532ed5df8953dcd14d74ce
title: isPeriodType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isperiodtype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isperiodtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 164a9dacd9e3b6dc2904eca48e892e68ffb3350f0c565252e92e957598d0402c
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

# isPeriodType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isPeriodType(t: Type): Boolean

Returns `true` if the input is the Period type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
