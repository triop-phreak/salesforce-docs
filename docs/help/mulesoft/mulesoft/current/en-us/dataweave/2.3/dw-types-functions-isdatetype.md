---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5763e901af49e0339e581da3ac6324082b6e12425fbc4b62e098af377a6a6def
title: isDateType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isdatetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isdatetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b9d158b8fc60ac2023ba65251b38c36b880511a5798470cffcbff4339fb00d64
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

# isDateType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isDateType(Type): Boolean

Returns `true` if the input is the Date type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
