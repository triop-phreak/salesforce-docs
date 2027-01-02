---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78a71f01fb1ce437180e1fd3935cb19436b73ea5080a54e0e5ba0e73a8b3e817
title: splitAt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-arrays-functions-splitat.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-arrays-functions-splitat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7a533c0cb9ab36c18dc9247f734ac3414bd82ab7073c61819164364f25b65b25
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# splitAt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## splitAt<T>(array: Array<T>, n: Number): Pair<Array<T>, Array<T>>

Splits an array into two at a given position.

_Introduced in DataWeave version 2.2.0._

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

## splitAt(array: Null, n: Any): Null

Helper function that enables `splitAt` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
