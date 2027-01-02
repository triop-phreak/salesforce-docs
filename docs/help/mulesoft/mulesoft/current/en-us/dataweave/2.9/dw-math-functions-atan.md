---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 675c76b1f7a8b0cc743200fa6d2a40d19103bd39ff9d2221281a5476500c811b
title: atan
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.9/dw-math-functions-atan.md
canonical_url: https://docs.mulesoft.com/dataweave/2.9/dw-math-functions-atan
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ebdb2ebfe65360b17b65ec69c94942316c2d22ede21e7dbb60c8e9ac950102b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.9"
latest: false
---
---
product: DataWeave
version: 2.9
---

# atan

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## atan(angle: Number): Number

Returns an arc tangent value that can range from `-pi/2` through `pi/2`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>angle</code></p></td><td><div><div><p>Number to convert into its arc tangent value.</p></div></div></td></tr></tbody></table>

### Example

This example shows how `atan` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "atan0":  atan(0),
  "atan13": atan(0.13),
  "atan-1": atan(-1)
}
```

#### Output

```Json
{
   "atan0": 0.0,
   "atan13": 0.12927500404814307,
   "atan-1": -0.7853981633974483
}
```
