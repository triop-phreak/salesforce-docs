---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2088f3b846b62acb1a5f78303fe291eb13fd06f270ffbda86c9926db14f51f1a
title: isStringType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8572592d847dfb8e5641985249e6019a1063b2d85b4889b4d6a690de349ddd8f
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

# isStringType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isStringType(Type): Boolean

Returns `true` if the input is the String type.

_Introduced in DataWeave 2.3.0. Supported by Mule 4.3 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p>t</p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isStringType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AString = String
output application/json
---
{
   a: isStringType(AString),
   b: isStringType(String),
   c: isStringType(Boolean),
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
