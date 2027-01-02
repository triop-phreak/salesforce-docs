---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 794c784178e63f22bb2806bd92955c0a1c09897a85ff52d8985374cb4641df36
title: splitAt
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-arrays-functions-splitat.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-arrays-functions-splitat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 03298e91f913363dd82a756ff567a299f28972ba563c92f749674f1a572cb0be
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
