---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7ac7cbc68d3f28cfa519190c3fa902ac112ff2abf42a659ef3091afeaa3438f
title: indexOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-arrays-functions-indexof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-arrays-functions-indexof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b297d4763a19f4de7968e4657fadc9c9527885ddbe20cb5885992dbfa21a8bc2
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

# indexOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## indexOf(Array<T>, T): Number

Returns the index of the first occurrence of an element within the array. If the value is not found,
it returns `-1`.

_Introduced in DataWeave 2.2.0. Supported by Mule 4.2 and later._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>array</code></p></td><td><p>The array of elements.</p></td></tr><tr><td><p><code>toFind</code></p></td><td><p>The element to find.</p></td></tr></tbody></table>

### Example

This example returns the index of the matching value from the input array. The index of `"Julian"`
is `2`.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Arrays
output application/json
var users = ["Mariano", "Leandro", "Julian"]
---
indexOf(users, "Julian")
```

#### Output

```json
2
```
