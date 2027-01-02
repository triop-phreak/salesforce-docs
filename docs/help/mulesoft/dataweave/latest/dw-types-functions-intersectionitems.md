---
product: DataWeave
version: 2.13
is-latest-version: true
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
