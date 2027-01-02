---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e60935efb304d6ded1f84605849debe3c9d7a8b7c5eb4f702bf0f3acb293b95
title: logn
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-math-functions-logn.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-math-functions-logn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4aeb02fc657b0c939556dbf2075c6e09f446631e86b350b95ba870252e5a549f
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
