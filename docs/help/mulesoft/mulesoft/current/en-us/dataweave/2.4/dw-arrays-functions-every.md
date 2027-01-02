---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 394ef1dee3460ce2a0ae77b02f7ea126f1af8cb879ca31c2bb81e8447c03f958
title: every
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-arrays-functions-every.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-arrays-functions-every
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f6ac5d2439ccb5ea9dd8dfde2eef43f4a9ac156e77d0c0c834d6ef2f86575225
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

# every

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## every<T>(list: Array<T>, condition: (T) -> Boolean): Boolean

Returns `true` if every element in the array matches the condition.

The function stops iterating after the first negative evaluation of an element in the array.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>list</code></p></td><td><p>The input array.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>A condition (or expression) to apply to elements in the input array.</p></td></tr></tbody></table>

### Example

This example applies a variety of expressions to the input arrays. The `$` references values of the
elements.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
var arr0 = [] as Array<Number>
output application/json
---
{ "results" : [
     "ok" : [
        [1,1,1] every ($ == 1),
        [1] every ($ == 1)
     ],
     "err" : [
        [1,2,3] every ((log('should stop at 2 ==', $) mod 2) == 1),
        [1,1,0] every ($ == 1),
        [0,1,1,0] every (log('should stop at 0 ==', $) == 1),
        [1,2,3] every ($ == 1),
        arr0 every true,
     ]
   ]
 }
```

#### Output

```JSON
{
   "results": [
     {
       "ok": [ true, true ]
     },
     {
       "err": [ false, false, false, false, false ]
     }
   ]
 }
```

## every(value: Null, condition: (Nothing) -> Any): Boolean

Helper function that enables `every` to work with a `null` value.

_Introduced in DataWeave version 2.3.0._
