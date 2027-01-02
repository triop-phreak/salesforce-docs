---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4255663f5c6bdbc7dd8e40734d3ae732620d593ca5f24194bb063fa3aff844ce
title: literalValueOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-types-functions-literalvalueof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-types-functions-literalvalueof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e6a037df6460ac1226a2d40e017a0461674b6485576e263a1e4a891353014da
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

# literalValueOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## literalValueOf(t: Type): String | Number | Boolean

Returns the value of an input belongs to the Literal type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `literalValueOf` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = "Mariano"
output application/json
---
{
   a: literalValueOf(AType)
}
```

#### Output

```Json
{
  "a": "Mariano"
}
```
