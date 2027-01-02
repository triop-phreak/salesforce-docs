---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f58934acc0190d1f8c4b054bdcc74dcc98f0a20b71e3a14e4cf3cdfeae4a99a
title: isPeriodType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isperiodtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isperiodtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4b0cf0ba9b817b51fb8e8d1f853c5d3b7f2a9e863168183af7286c995b61b5ba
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
