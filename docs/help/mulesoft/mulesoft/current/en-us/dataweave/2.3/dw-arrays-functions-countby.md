---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 40763f0db7bcea7f7e5fb413bc9d1a4bd259cbd99337a544e3f5c8830ac34d05
title: countBy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-arrays-functions-countby.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-arrays-functions-countby
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 35756fd9550cfac285520c4da85b897240d0126e84d14ff8d23e33b561222e7c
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

# countBy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## countBy(Array<T>, (T) -> Boolean): Number

Counts the elements in an array that return `true` when the matching function is applied to the
value of each element.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The input array that contains elements to match.</p></td></tr><tr><td><p><code>matchingFunction</code></p></td><td><p>A function to apply to elements in the input array.</p></td></tr></tbody></table>

### Example

This example counts the number of elements in the input array (\[1, 2, 3, 4\]) that return `true`
when the function `(($ mod 2) == 0)` is applied their values. In this case, the values of _two_ of
the elements, both `2` and `4`, match because `2 mod 2 == 0` and `4 mod 2 == 0`. As a consequence,
the `countBy` function returns `2`. Note that `mod` returns the modulus of the operands.

#### Source

```DataWeave
 %dw 2.0
 import * from dw::core::Arrays
 output application/json
 ---
{ "countBy" : [1, 2, 3, 4] countBy (($ mod 2) == 0) }
```

#### Output

```JSON
{ "countBy": 2 }
```
