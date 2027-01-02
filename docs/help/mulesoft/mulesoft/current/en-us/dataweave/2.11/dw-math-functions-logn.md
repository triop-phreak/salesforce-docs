---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a5f337ef1916e95da636a2242151baf132aadb2c1fc21576deb1481aafae3e3
title: logn
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-math-functions-logn.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-math-functions-logn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fa5bd688a121aee187cad0a78e3182f9115a6cb7df63a36b6ec3c6f9120c3763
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

# logn

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## logn(a: Number): Number | NaN

Returns the natural logarithm (base `e`) of a number.

If the input value is less than or equal to zero, the result is `NaN` (or `null`).

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>a</code></p></td><td><div><div><p>Number to convert into its natural logarithm.</p></div></div></td></tr></tbody></table>

### Example

This example shows how `logn` behaves with different inputs.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
   "logn10":  logn(10),
   "logn13": logn(0.13),
   "logn-20": logn(-20)
}
```

#### Output

```Json
{
   "logn10": 2.302585092994046,
   "logn13": -2.0402208285265546,
   "logn-20": null
}
```
