---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ad7764baf665058f364ea99724eb9d62f473dd0d23871a35096c5e4ea52c20ea
title: isStringType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bf6de1b52ee47fe98c6630622feb8a8d7118c14acefb7c15ba9ee3da2614312d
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

# isStringType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isStringType(t: Type): Boolean

Returns `true` if the input is the String type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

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
