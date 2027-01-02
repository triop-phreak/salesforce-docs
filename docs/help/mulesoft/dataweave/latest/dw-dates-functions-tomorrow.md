---
product: DataWeave
version: 2.13
is-latest-version: true
---

# tomorrow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## tomorrow(): Date

Returns the date for tomorrow as a `Date` type.

_Introduced in DataWeave version 2.4.0._

### Example

This example shows the output of `tomorrow` function.

#### Source

```DataWeave
%dw 2.0
import tomorrow from dw::core::Dates
output application/json
---
tomorrow()
```

#### Output

```Json
"2021-05-16"
```
