---
product: DataWeave
version: 2.13
is-latest-version: true
---

# toRadixNumber

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## toRadixNumber(number: Number, radix: Number): String

Transforms a decimal number into a number string in other radix.

_Introduced in DataWeave version 2.2.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>number</code></p></td><td><p>The decimal number.</p></td></tr><tr><td><p><code>radix</code></p></td><td><p>The radix of the result number.</p></td></tr></tbody></table>

### Example

This example shows how the `toRadixNumber` behaves under different inputs.

#### Source

```DataWeave
%dw 2.0
import toRadixNumber from dw::core::Numbers
output application/json
---
{
    a: toRadixNumber(2, 2),
    b: toRadixNumber(255, 16)
}
```

#### Output

```JSON
{
  "a": "10",
  "b": "ff"
}
```
