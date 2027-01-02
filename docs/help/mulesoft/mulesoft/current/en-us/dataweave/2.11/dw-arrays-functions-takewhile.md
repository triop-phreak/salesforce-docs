---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ff9b11fe410a4d4b6dcccff52258a5d8fc749d345e56e0334c9f5d24f24631f
title: takeWhile
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-arrays-functions-takewhile.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-arrays-functions-takewhile
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc1efee4c923b200f91c364d8b946e0529df2b2075db5c2e23632985ff40adfe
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

# takeWhile

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## takeWhile<T>(array: Array<T>, condition: (item: T) -> Boolean): Array<T>

Selects elements from the array while the condition is met but stops the selection process when it
reaches an element that fails to satisfy the condition.

To select all elements that meet the condition, use the `filter` function.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>The condition (or expression) used to match an element in the array.</p></td></tr></tbody></table>

### Example

This example iterates over the elements in the array and selects only those with an index that is
`<= 1` and stops selecting elements when it reaches one that is greater than `2`. Notice that it
does not select the second `1` because of the `2` that precedes it in the array. The function
outputs the result into an array.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var arr = [0,1,2,1]
---
arr takeWhile $ <= 1
```

#### Output

```json
[0, 1]
```

## takeWhile(array: Null, condition: (item: Nothing) -> Any): Null

Helper function that enables `takeWhile` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
