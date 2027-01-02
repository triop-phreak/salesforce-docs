---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e72bbf4661508de5ca5561aef22fdaf5fe48bb513bb84f28aae2566cb8c38e10
title: filter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-filter.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-filter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 92a4dc349b1aa0077bb6c80e047f4590f6abd4670e0432d1fef17d78d8ee780f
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

# filter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## filter(Array<T>, (item: T, index: Number) -> Boolean): Array<T>

Iterates over an array and applies an expression that returns matching values.

The expression must return `true` or `false`. If the expression returns `true` for a value or index
in the array, the value gets captured in the output array. If it returns `false` for a value or
index in the array, that item gets filtered out of the output. If there are no matches, the output
array will be empty.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>items</code></p></td><td><p>The array to filter.</p></td></tr><tr><td><p><code>criteria</code></p></td><td><p>Boolean expression that selects an <code>item</code> and/or <code>index</code>.</p></td></tr></tbody></table>

### Example

This example returns an array of values in the array that are greater than `2`.

#### Source

```DataWeave
[9,2,3,4,5] filter (value, index) -> (value > 2)
```

#### Output

```JSON
[9,3,4,5]
```

### Example

This example returns an array of all values found at an index greater than `2`.

#### Source

```DataWeave
[9,2,3,4,5] filter ((value, index) -> (index > 2))
```

#### Output

```JSON
[4,5]
```

### Example

This example returns an array of all items found at an index (`$$`) greater than `1` where the value
of the element is less than `5`. Notice that it is using anonymous parameters as selectors instead
of using named parameters in an anonymous function.

#### Source

```DataWeave
%dw 2.0
output application/json
---
[9, 2, 3, 4, 5] filter (($$ > 1) and ($ < 5))
```

#### Output

```JSON
[3,4]
```

### Example

This example reads a JSON array that contains objects with `user` and `error` keys, and uses the
`filter` function to return only the objects in which the value of the `error` key is `null`.

#### Source

```DataWeave
%dw 2.0
output application/json

var users = [
   {
      "user": {
         "name": "123",
         "lastName": "Smith"
      },
      "error": "That name doesn't exists"
   },
   {
      "user": {
         "name": "John",
         "lastName": "Johnson"
      },
      "error": null
   }
]
---
users filter ((item, index) -> item.error == null)
```

#### Output

```JSON
[
  {
    "user": {
      "name": "John",
      "lastName": "Johnson"
    },
    "error": null
  }
]
```

### Example

This example reads a JSON array and uses the `filter` function to extract the phone numbers that are
active.

#### Input

```JSON
{
  "Id": "1184001100000000517",
  "marketCode": "US",
  "languageCode": "en-US",
  "profile": {
  "base": {
     "username": "TheMule",
     "activeInd": "R",
     "phone": [
       {
          "activeInd": "Y",
          "type": "mobile",
          "primaryInd": "Y",
          "number": "230678123"
       },
       {
         "activeInd": "N",
         "type": "mobile",
         "primaryInd": "N",
         "number": ""
       },
       {
          "activeInd": "Y",
          "type": "mobile",
          "primaryInd": "Y",
          "number": "154896523"
       }

      ]
    }
  }
 }
```

#### DataWeave Script

```DataWeave
%dw 2.0
output application/json
---
{
    id: payload.Id,
    markCode: payload.marketCode,
    languageCode: payload.languageCode,
    username: payload.profile.base.username,
    phoneNumber: (payload.profile.base.phone filter ($.activeInd == "Y" and $.primaryInd== "Y")).number default []
}
```

#### Output

```JSON
{
  "id": "1184001100000000517",
  "markCode": "US",
  "languageCode": "en-US",
  "username": "TheMule",
  "phoneNumber": [
  "230678123"
  "154896523"
]
}
```

## filter(Null, (item: Nothing, index: Nothing) -> Boolean): Null

Helper function that enables `filter` to work with a `null` value.
