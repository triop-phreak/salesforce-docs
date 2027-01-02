---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 920c70450b65de21bc2faa14d896e08d3fda5c37eddc525ced98568703d8ec65
title: isObjectType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-isobjecttype.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-isobjecttype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a61a99382871b5ee32aac56d4dada41bb2628804a354907b2ad4123edaa4bd4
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

# isObjectType

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## isObjectType(t: Type): Boolean

Returns `true` if the input is the Object type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `isObjectType` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String}
output application/json
---
{
   a: isObjectType(AType),
   b: isObjectType(Boolean),
}
```

#### Output

```Json
{
  "a": true,
  "b": false
}
```
