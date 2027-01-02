---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1c03b78f075c94746be6c97e114dffa29826c359293b7f5badc3f09db3841ff2
title: isFunctionType
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-isfunctiontype.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-isfunctiontype
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 28156b8fb0910094b0862c9cec0d330ded5f3c12cbbea1e95ace1d72b88ec1fc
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
