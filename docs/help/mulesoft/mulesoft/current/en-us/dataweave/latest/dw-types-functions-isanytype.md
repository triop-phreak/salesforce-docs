---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95e28ca865b4d0f39da5403ff9bcd0cd2e5e2311dd8b433382bd7e197185984e
title: isAnyType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isanytype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isanytype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 453f8ee1551a71cd990bf90520703aa45dcffee95257f7046bb305fbada0f264
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# isAnyType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isAnyType(t: Type): Boolean

Returns `true` if the input is the Any type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isAnyType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AAny = Any
output application/json
---
{
   a: isAnyType(AAny),
   b: isAnyType(Any),
   c: isAnyType(String),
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
