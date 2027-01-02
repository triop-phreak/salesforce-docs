---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c84ec418dd1e1dbbd38a96bddf07d3c43788e2d0da21f6e856fac9165d7bff9b
title: flatten
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.4/dw-core-functions-flatten.md
canonical_url: https://docs.mulesoft.com/dataweave/2.4/dw-core-functions-flatten
source_site: docs.mulesoft.com
content_type: documentation
content_hash: baf274f02fc7018d703fef373aab0e27a208f95f0f2a20a5eee054c016be9a7b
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

# flatten

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## flatten<T, Q>(@StreamCapable items: Array<Array<T> | Q>): Array<T | Q>

Turns a set of subarrays (such as `[ [1,2,3], [4,5,[6]], [], [null] ]`) into a single, flattened
array (such as `[ 1, 2, 3, 4, 5, [6], null ]`).

Note that it flattens only the first level of subarrays and omits empty subarrays.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>items</code></p></td><td><p>The input array of arrays made up of any supported types.</p></td></tr></tbody></table>

### Example

This example defines three arrays of numbers, creates another array containing those three arrays,
and then uses the flatten function to convert the array of arrays into a single array with all
values.

#### Source

```DataWeave
%dw 2.0
output application/json
var array1 = [1,2,3]
var array2 = [4,5,6]
var array3 = [7,8,9]
var arrayOfArrays = [array1, array2, array3]
---
flatten(arrayOfArrays)
```

#### Output

```JSON
[ 1,2,3,4,5,6,7,8,9 ]
```

### Example

This example returns a single array from nested arrays of objects.

#### Source

```DataWeave
%dw 2.0
var myData =
{ user : [
   {
     group : "dev",
     myarray : [
       { name : "Shoki", id : 5678 },
       { name : "Mariano", id : 9123 }
     ]
   },
   {
     group : "test",
     myarray : [
       { name : "Sai", id : 2001 },
       { name : "Peter", id : 2002 }
     ]
   }
 ]
}
output application/json
---
flatten(myData.user.myarray)
```

#### Output

```JSON
[
  {
    "name": "Shoki",
    "id": 5678
  },
  {
    "name": "Mariano",
    "id": 9123
  },
  {
    "name": "Sai",
    "id": 2001
  },
  {
    "name": "Peter",
    "id": 2002
  }
]
```

Note that if you use `myData.user.myarray` to select the array of objects in `myarray`, instead of
using `flatten(myData.user.myarray)`, the output is a nested array of objects:

```JSON
[
  [
    {
      "name": "Shoki",
      "id": 5678
    },
    {
      "name": "Mariano",
      "id": 9123
    }
  ]
]
```

## flatten(@StreamCapable value: Null): Null

Helper function that enables `flatten` to work with a `null` value.
