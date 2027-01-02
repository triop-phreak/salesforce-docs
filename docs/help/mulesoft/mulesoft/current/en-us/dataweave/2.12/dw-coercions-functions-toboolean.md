---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42d2f002882c4c377bcdf4171c96e1d36194c7592e1624e09722f60cc9c052bb
title: toBoolean
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-coercions-functions-toboolean.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-coercions-functions-toboolean
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ff85f9c29340972082ce64f90576e2997528f14eebd8cbe1c224060dbfb8cf0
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

# toBoolean

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toBoolean(str: String): Boolean

Transform a `String` value into a `Boolean` value.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>str</code></p></td><td><p>The <code>String</code> value to transform into a <code>Boolean</code> value.</p></td></tr></tbody></table>

### Example

This example shows how `toBoolean` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Coercions
output application/json
---
{
  a: toBoolean("true"),
  b: toBoolean("false"),
  c: toBoolean("FALSE"),
  d: toBoolean("TrUe")
}
```

#### Output

```Json
{
  "a": true,
  "b": false,
  "c": false,
  "d": true
}
```
