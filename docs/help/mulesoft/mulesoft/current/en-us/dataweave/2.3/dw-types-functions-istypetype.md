---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e9cd0cae250979ee108a5bebe0146066807b038b7eff431fc7cb1458367a63e1
title: isTypeType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-istypetype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-istypetype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bffa6dacb6bd0d000652af25ce760fb8d854756df1ecfcc4b48788d145eef1f1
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

# isTypeType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isTypeType(Type): Boolean

Returns `true` if the input is the Type type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isTypeType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = Type
output application/json
---
{
   a: isTypeType(AType),
   b: isTypeType(Type),
   c: isTypeType(String),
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
