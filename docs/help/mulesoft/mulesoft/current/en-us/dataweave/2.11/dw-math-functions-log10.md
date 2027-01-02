---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f5af3a502bcb5b58b52b651e4b0ab5d06e6605eb482e351f9ffa6066b7cf3875
title: log10
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-math-functions-log10.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-math-functions-log10
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d0391c04f5856a1252dbbc255cc82c178ca5e0c4c8a4de859b4bc72a95c10b5e
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# log10

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## log10(a: Number): Number | NaN

Returns the logarithm base 10 of a number.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>a</code></p></td><td><div><div><p>A <code>Number</code> value that serves as input to the function.</p></div></div></td></tr></tbody></table>

### Example

This example shows how `log10` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "log1010": log10(10),
  "log1013": log10(0.13),
  "log10-20": log10(-20)
}
```

#### Output

```Json
{
   "log1010": 1.0,
   "log1013": -0.8860566476931632,
   "log10-20": null
}
```
