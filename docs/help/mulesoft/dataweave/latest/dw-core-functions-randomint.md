---
product: DataWeave
version: 2.13
is-latest-version: true
---

# randomInt

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## randomInt(upperBound: Number): Number

Returns a pseudo-random whole number from `0` to the specified number (exclusive).

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>upperBound</code></p></td><td><p>A number that sets the upper bound of the random number.</p></td></tr></tbody></table>

### Example

This example returns an integer from 0 to 1000 (exclusive).

#### Source

```DataWeave
%dw 2.0
output application/json
---
{ price: randomInt(1000) }
```

#### Output

```JSON
{ "price": 442.0 }
```
