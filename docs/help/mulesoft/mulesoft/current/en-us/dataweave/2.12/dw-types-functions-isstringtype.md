---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 60612f23a9b8121ecfcc486b140a3ad38b37f608fde205e527d5751cdea62a31
title: isStringType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18e8d5cd0d39a0147b3fce3bbcbab5465e0b3c9aadbac9b9e42ad52c607536d4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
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
