---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7006351d2410c758a747ce39fa23e5c69898b58ff669f02bde4ed4fc44e2c395
title: takeWhile
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-arrays-functions-takewhile.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-arrays-functions-takewhile
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2c08987072ed2698bc9f2bad08b17a037e0daedb1ac8be8fa16d1c112e2a7b5a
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

# takeWhile

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## takeWhile(Array<T>, (item: T) -> Boolean): Array<T>

Selects elements from the array while the condition is met but stops the selection process when it
reaches an element that fails to satisfy the condition.

To select all elements that meet the condition, use the `filter` function.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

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
