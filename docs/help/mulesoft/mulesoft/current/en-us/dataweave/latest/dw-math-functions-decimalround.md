---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3fcb3ebe384d7da2ecf9fdedae7886c143188d70e134376494ec8fc4eb4dddab
title: decimalRound
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-math-functions-decimalround.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-math-functions-decimalround
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e892699c3aa4fce29d52926034a75b8efc1db84e33a3cf115697d9ea1256d81b
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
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
