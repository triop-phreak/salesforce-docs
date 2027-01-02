---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16b83a3a6c6f29bbdd8059b5464125cee5582def1c4afbfbaab47abb6c9be723
title: isNothingType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isnothingtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isnothingtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 95c086602447cfa512c37621bb543e6a3119efbfc780d4092178b413844605db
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

# isNothingType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNothingType(t: Type): Boolean

Returns `true` if the input is the Nothing type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isNothingType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ANothing = Nothing
output application/json
---
{
   a: isNothingType(ANothing),
   b: isNothingType(Nothing),
   c: isNothingType(String),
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
