---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c3dabc2b839ce2c6de78c46fefcbcff79d38ff3a4a7b1a64fb58fafe85bedbb
title: unionItems
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-types-functions-unionitems.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-types-functions-unionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 496654d2174c559b64cd4b5240dc85b87e7bfd9388ae192e1e1a3fde42d42663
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

# unionItems

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## unionItems(t: Type): Array<Type>

Returns an array of all the types that define a given Union type. This function fails if the input
is not a Union type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `unionItems` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = String | Number
output application/json
---
{
   a: unionItems(AType)
}
```

#### Output

```Json
{
  "a": ["String","Number"]
}
```
