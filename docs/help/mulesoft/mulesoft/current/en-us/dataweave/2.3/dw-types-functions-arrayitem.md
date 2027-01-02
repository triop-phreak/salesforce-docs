---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e8e3203abf9262de9484a6143e8c700ebdddbab74114f3f197792dcdc6679bd
title: arrayItem
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-arrayitem.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-arrayitem
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52eb10d007649b471c8412f3389babc9012f0cff41c55fb913393008fdd79eba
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

# arrayItem

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## arrayItem(Type): Type

Returns the type of the given array. This function fails if the input is not an Array type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `arrayItem` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type ArrayOfString = Array<String>
type ArrayOfNumber = Array<Number>
type ArrayOfAny = Array<Any>
type ArrayOfAnyDefault = Array
output application/json
---
{
   a: arrayItem(ArrayOfString),
   b: arrayItem(ArrayOfNumber),
   c: arrayItem(ArrayOfAny),
   d: arrayItem(ArrayOfAnyDefault)
}
```

#### Output

```Json
{
  "a": "String",
  "b": "Number",
  "c": "Any",
  "d": "Any"
}
```
