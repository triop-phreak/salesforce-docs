---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bef5c4d3a0e62dff57901eaff144b459a3e92f9657f8cf189d76aba7c6adca5
title: slice
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-arrays-functions-slice.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-arrays-functions-slice
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 52c053d431fec7e3e7699d88ace7482326830591db9255753c4eb18ca62fd31f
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

# slice

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## slice(Array<T>, Number, Number): Array<T>

Selects the interval of elements that satisfy the condition: `from <= indexOf(array) < until`

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements.</p></td></tr><tr><td><p><code>from</code></p></td><td><p>The starting index of the interval of elements to include from the array.<br>If this value is negative, the function starts including from the first element of the array. If this value is higher than the last index of the array, the function returns an empty array (<code>[]</code>).</p></td></tr><tr><td><p><code>until</code></p></td><td><p>The ending index of the interval of elements to include from the array.<br>If this value is higher than the last index of the array, the function includes up to the last element of the array. If this value is lower than the first index of the array, the function returns an empty array (<code>[]</code>).</p></td></tr></tbody></table>

### Example

This example returns an array that contains the values of indices 1, 2, and 3 from the input array.
It excludes the values of indices 0, 4, and 5.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var arr = [0,1,2,3,4,5]
---
slice(arr, 1, 4)
```

#### Output

```json
[1, 2, 3]
```
