---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37aebae252e59fb6710a28ad9de64e67c60f0cf447c9e119c5ec63d279e1bf11
title: intersectionItems
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-types-functions-intersectionitems.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-types-functions-intersectionitems
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45bcacaa9894644c50a0c649b2b3c0ab4bdf7b1027965fd843fd856b098ca55a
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

# intersectionItems

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## intersectionItems(t: Type): Array<Type>

Returns an array of all the types that define a given Intersection type. This function fails if the
input is not an Intersection type.

_Introduced in DataWeave version 2.3.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>t</code></p></td><td><p>The type to check.</p></td></tr></tbody></table>

### Example

This example shows how `intersectionItems` behaves with different inputs. Note that the `AType`
variable defines an Intersection type `{name: String} & {age: Number}` by using an `&` between the
two objects.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Types
type AType = {name: String} & {age: Number}
output application/json
---
{
   a: intersectionItems(AType)
}
```

#### Output

```Json
{
  "a": ["Object","Object"]
}
```
