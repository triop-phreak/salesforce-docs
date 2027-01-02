---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ea0f01fcbaf3fa394bcb791422448b625e911f5a2d51ed9d06edb59c9e5d40b
title: isStringType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-types-functions-isstringtype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-types-functions-isstringtype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04fc5f0895371690074f3ea8ad8073da5d87bf0964bae7e19993356efccfdd6b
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
