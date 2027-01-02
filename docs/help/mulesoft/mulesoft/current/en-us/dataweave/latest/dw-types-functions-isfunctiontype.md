---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 275c1af48eb76f0782ab8cb4c2c7cd97153356c3ed60dcc7deedc406bc479839
title: isFunctionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ece4612c828f9451bbb2a09a781b60f13dd72e8f7efc1a93eca58b8599201fdd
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

# isFunctionType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isFunctionType(t: Type): Boolean

Returns `true` if the input is the Function type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isFunctionType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AFunction = (String) -> String
output application/json
---
{
   a: isFunctionType(AFunction),
   b: isFunctionType(Boolean)
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
