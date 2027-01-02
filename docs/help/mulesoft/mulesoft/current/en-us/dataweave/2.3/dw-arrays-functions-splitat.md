---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2146b3f3abf2a0c2355716cc5175317a0a99d478e609bab86b61eb87bef644ee
title: splitAt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-arrays-functions-splitat.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-arrays-functions-splitat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9365f6a0296f4c63ef7cdd23c20ff38fa034f03a658f97e31ecb49ceb5d9e4a
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
---
product: DataWeave
version: 2.3
---

# splitAt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## splitAt(Array<T>, Number): Pair<Array<T>, Array<T>>

Splits an array into two at a given position.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements.</p></td></tr><tr><td><p><code>n</code></p></td><td><p>The index at which to split the array.</p></td></tr></tbody></table>

### Example

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var users = ["Mariano", "Leandro", "Julian"]
---
users splitAt 1
```

#### Output

```json
{
  "l": ["Mariano"],
  "r": ["Leandro", "Julian"]
}
```
