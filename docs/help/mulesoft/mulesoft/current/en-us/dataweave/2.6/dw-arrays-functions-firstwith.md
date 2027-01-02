---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed963ceeab99199c285bf1bc5629041d28dbaa8821b42fc58baae24e3b53f449
title: firstWith
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.6/dw-arrays-functions-firstwith.md
canonical_url: https://docs.mulesoft.com/dataweave/2.6/dw-arrays-functions-firstwith
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0f2cdf558a0dd3e47022d0f22a62df6e060ee893bdb55abadde20587cd4b116
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
---
product: DataWeave
version: 2.6
---

# firstWith

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## firstWith<T>(array: Array<T>, condition: (item: T, index: Number) -> Boolean): T | Null

Returns the first element that satisfies the condition, or returns `null` if no element meets the
condition.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements to search.</p></td></tr><tr><td><p><code>condition</code></p></td><td><p>The condition to satisfy.</p></td></tr></tbody></table>

### Example

This example shows how `firstWith` behaves when an element matches and when an element does not
match.

#### Source

```DataWeave
%dw 2.0
output application/json
import firstWith from dw::core::Arrays
var users = [{name: "Mariano", lastName: "Achaval"}, {name: "Ana", lastName: "Felisatti"}, {name: "Mariano", lastName: "de Sousa"}]
---
{
  a: users firstWith ((user, index) -> user.name == "Mariano"),
  b: users firstWith ((user, index) -> user.name == "Peter")
}
```

#### Output

```Json
{
  "a": {
    "name": "Mariano",
    "lastName": "Achaval"
  },
  "b": null
}
```

## firstWith(array: Null, condition: (item: Nothing, index: Nothing) -> Any): Null

Helper function that enables `firstWith` to work with a `null` value.

_Introduced in DataWeave version 2.4.0._
