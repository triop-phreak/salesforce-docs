---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8868c4a6839f14f0c03e750455cb042a663c31435e7985822c5796c5f241aeaf
title: lastIndexOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-core-functions-lastindexof.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-core-functions-lastindexof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4ed1e53a44346533a8c8787372952e908ffbc68baf31adcc854a7098e138830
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

# lastIndexOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## lastIndexOf(array: Array, value: Any): Number

Returns the index of the _last_ occurrence of the specified element in a given array or `-1` if the
array does not contain the element.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements to search.</p></td></tr><tr><td><p><code>value</code></p></td><td><p>The value to search.</p></td></tr></tbody></table>

### Example

This example shows how `indexOf` behaves given different inputs.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
  present: ["a","b","c","d"] lastIndexOf "c",
  notPresent: ["x","w","x"] lastIndexOf "c",
  presentMoreThanOnce: ["a","b","c","c"] lastIndexOf "c",
}
```

#### Output

```Json
{
  "present": 2,
  "notPresent": -1,
  "presentMoreThanOnce": 3
}
```

## lastIndexOf(array: String, value: String): Number

Takes a string as input and returns the index of the _last_ occurrence of a given search string
within the input. The function returns `-1` if the search string is not present in the input.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>string</code></p></td><td><p>The string to search.</p></td></tr><tr><td><p><code>value</code></p></td><td><p>A string value to search for within the input string.</p></td></tr></tbody></table>

### Example

This example shows how the `indexOf` behaves given different inputs.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
  present: "abcd" lastIndexOf "c",
  notPresent: "xyz" lastIndexOf "c",
  presentMoreThanOnce: "abcdc" lastIndexOf "c",
}
```

#### Output

```Json
{
  "present": 2,
  "notPresent": -1,
  "presentMoreThanOnce": 4
}
```

## lastIndexOf(array: Null, value: Any): Number

Helper function that enables `lastIndexOf` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
