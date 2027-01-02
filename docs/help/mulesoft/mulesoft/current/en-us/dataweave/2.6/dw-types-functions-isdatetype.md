---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 497ca3be946a47ec9aa7800b2d46661237e2ad4038c33fbe9640229bfa4ba6f7
title: isDateType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isdatetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isdatetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6aaab1087be027fee24936b9fd98853c476fe806df6287f41c8ce84e75c8a46c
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

# isDateType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isDateType(t: Type): Boolean

Returns `true` if the input is the Date type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isDateType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ADate = Date
output application/json
---
{
   a: isDateType(ADate),
   b: isDateType(Date),
   c: isDateType(String),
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
