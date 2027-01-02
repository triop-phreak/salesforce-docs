---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 737a9e3ad16834780245f599d361bff16b2de02886ad7ba394fe128288eb6545
title: isNothingType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isnothingtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isnothingtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: af29795b6df1ab304a6e5407f179b498c1a761a21f4921d4b18198e3f67a5f34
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

# isNothingType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isNothingType(Type): Boolean

Returns `true` if the input is the Nothing type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
