---
product: DataWeave
version: 2.13
is-latest-version: true
---

# decimalRound

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## decimalRound(n: Number, ctx: OperationContext = DECIMAL\_128\_CONTEXT)

Returns the argument number with rounding specified by the operation context.

### Example

This example shows how `decimalRound` behaves with different operation contexts.

#### Source

```DataWeave
%dw 2.0
import * from dw::util::Math
output application/json
---
{
  "decimalRound123456": decimalRound(123.456, {precision: 4, roundingMode: "HALF_UP"}),
  "decimalRound25HalfUp": decimalRound(2.5, {precision: 1, roundingMode: "HALF_UP"}),
  "decimalRound25HalfEven": decimalRound(2.5, {precision: 1, roundingMode: "HALF_EVEN"})
}
```

#### Output

```Json
{
   "decimalRound123456": 123.5,
   "decimalRound25HalfUp": 3,
   "decimalRound25HalfEven": 2
}
```
