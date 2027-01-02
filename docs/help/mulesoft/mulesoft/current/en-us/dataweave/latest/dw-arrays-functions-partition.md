---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6db1795a165a5b3370e274ce584601923322edfc20629f545ec9bf4f393b1a1f
title: partition
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-arrays-functions-partition.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-arrays-functions-partition
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd6c2c064524c99637326766db46e7295101e7c44a7c4bfb725ea719ba701c03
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

# partition

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## partition<T>(array: Array<T>, condition: (item: T) -> Boolean): { success: Array<T>, failure: Array<T> }

Separates the array into the elements that satisfy the condition from those that do not.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements to split.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>The condition (or expression) used to match an element in the array.</p></td></tr></tbody></table>

### Example

This example partitions numbers found within an input array. The even numbers match the criteria set
by the lambda expression `(item) → isEven(item)`. The odd do not. The function generates the
`"success"` and `"failure"` keys within the output object.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var arr = [0,1,2,3,4,5]
---
arr partition (item) -> isEven(item)
```

#### Output

```json
{
  "success": [0, 2, 4],
  "failure": [1, 3, 5]
}
```

## partition(array: Null, condition: (item: Nothing) -> Any): Null

Helper function that enables `partition` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
