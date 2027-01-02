---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 28bb3e42da13d52dcca5cc96b4723dd062cf801406c93733c49747e9404da092
title: typeOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-typeof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-typeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43d9aaf24e423c8a39cb439f6b5c9c0bc79dd95211abb5990cdaa8d4900d861f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# typeOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## typeOf<T>(value: T): Type<T>

Returns the primitive data type of a value, such as `String`.

A value’s type is taken from its runtime representation and is never one of the arithmetic types
(intersection, union, `Any`, or `Nothing`) nor a type alias. If present, metadata of a value is
included in the result of `typeOf` (see
[metadataOf](https://docs.mulesoft.com/dataweave/latest/dw-types-functions-metadataof)).

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>value</code></p></td><td><p>Input value to evaluate.</p></td></tr></tbody></table>

### Example

This example identifies the type of several input values.

#### Source

```DataWeave
%dw 2.0
output application/json
---
[ typeOf("A b"), typeOf([1,2]), typeOf(34), typeOf(true), typeOf({ a : 5 }) ]
```

#### Output

```JSON
[ "String", "Array", "Number", "Boolean", "Object" ]
```

### Example

This example shows that the type of a value is independent of the type with which it is declared.

#### Source

```DataWeave
%dw 2.0
output application/json

var x: String | Number = "clearly a string"
var y: "because" = "because"
---
[typeOf(x), typeOf(y)]
```

#### Output

```JSON
["String", "String"]
```
