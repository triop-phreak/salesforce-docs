---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 93547a33bcfb1c1155d1e72f3af01c88b73541063bb9e068fdfbeb9637398435
title: typeOf
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.3/dw-core-functions-typeof.md
canonical_url: https://docs.mulesoft.com/dataweave/2.3/dw-core-functions-typeof
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fd2a63184fb02bdb5568e074642209335a784b4076b27e07b2c79ef1a1cf285c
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

# typeOf

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## typeOf(T): Type<T>

Returns the type of a value.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>value</code></p></td><td><p>A string, object, array, number, or other supported type.</p></td></tr></tbody></table>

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
