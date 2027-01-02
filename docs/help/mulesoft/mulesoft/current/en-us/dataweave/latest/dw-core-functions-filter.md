---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 64eaed328711bf2beb55cb43a54e78454fe8dc74833e6ebd08fcab7ac66169ad
title: filter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-filter.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-filter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 587cf1d9d60d9fd1b3176067e7254b451d000b2decbf395cd65bde4e3c13b1dc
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

# filter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## filter<T>(@StreamCapable items: Array<T>, criteria: (item: T, index: Number) -> Boolean): Array<T>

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

This example returns an array of all the users with age bigger or equal to 30. The script accesses
data of each element from within the lambda expression.

#### Source

```DataWeave
%dw 2.0
---
[{name: "Mariano", age: 37}, {name: "Shoki", age: 30}, {name: "Tomo", age: 25}, {name: "Ana", age: 29}]
          filter ((value, index) -> value.age >= 30)
```

#### Output

```JSON
[
   {
     "name": "Mariano",
     "age": 37
   },
   {
     "name": "Shoki",
     "age": 30
   }
]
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

#### Source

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

## filter(@StreamCapable text: String, criteria: (character: String, index: Number) -> Boolean): String

Iterates over a string and applies an expression that returns matching values.

The expression must return `true` or `false`. If the expression returns `true` for a character or
index in the array, the character gets captured in the output string. If it returns `false` for a
character or index in the array, that character gets filtered out of the output. If there are no
matches, the output string will be empty.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>text</code></p></td><td><p>The text to filter.</p></td></tr><tr><td><p><code>criteria</code></p></td><td><p>The criteria to use.</p></td></tr></tbody></table>

### Example

This example shows how `filter` can be used to remove all characters in odd positions.

#### Source

```DataWeave
%dw 2.0
output application/json
---
"hello world" filter ($$ mod 2) == 0
```

#### Output

```Json
"hlowrd"
```

## filter(@StreamCapable value: Null, criteria: (item: Nothing, index: Nothing) -> Any): Null

Helper function that enables `filter` to work with a `null` value.
