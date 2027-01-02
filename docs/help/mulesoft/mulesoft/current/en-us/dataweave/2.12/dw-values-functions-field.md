---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 677b5549a6242b91cdb7e43665f8bd3090828b01cba0afef78cc6223e511c361
title: field
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-values-functions-field.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-values-functions-field
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7feedb51b077c6c19ccfe756265f93a8ab7f3ca9e4d24da5f83da05d74711f04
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

# field

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## field(namespace: Namespace | Null = null, name: String): PathElement

This function creates a `PathElement` data type to use for selecting an _object field_ and populates
the type’s `selector` field with the given string.

Some versions of the `update` and `mask` functions accept a `PathElement` as an argument.

_Introduced in DataWeave version 2.2.2._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>namespace</code></p></td><td><p>The namespace of the field to select. If not specified, a null value is set.</p></td></tr><tr><td><p><code>name</code></p></td><td><p>A string that names the attribute to select.</p></td></tr></tbody></table>

### Example

This example creates an object field selector for a specified namespace (`ns0`) and sets the
selector’s value to `"myFieldName"`. In the output, also note that the value of the `"kind"` key is
`"Object"`.

#### Source

```DataWeave
%dw 2.0
output application/json
import * from dw::util::Values
ns ns0 http://acme.com/foo
---
field(ns0 , "myFieldName")
```

#### Output

```Json
{
   "kind": "Object",
   "namespace": "http://acme.com/foo",
   "selector": "myFieldName"
 }
```
