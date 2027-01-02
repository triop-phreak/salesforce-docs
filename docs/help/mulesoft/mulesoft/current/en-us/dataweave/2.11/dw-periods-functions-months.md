---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 758c6c8b1b4294ac5f5d2e71baf03b2fef659996bb0cee75dadee48fc307d3c1
title: months
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.11/dw-periods-functions-months.md
canonical_url: https://docs.mulesoft.com/dataweave/2.11/dw-periods-functions-months
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 602563544eb889333c8d77c3e5c52d7e4b3985a42c5f5897b4dea9aa87189125
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.11"
latest: false
---
---
product: DataWeave
version: 2.11
---

# months

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## months(nMonths: Number): Period

Creates a Period value from the provided number of months.

The function applies the `period` function to the input value.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>nMonths</code></p></td><td><p>The number of months as a whole number. A positive or negative number is valid.</p></td></tr></tbody></table>

### Example

This example shows how `months` behaves with different inputs. It adds a month to a DateTime value,
and it converts the whole number `4` to a number of months in the Period format (`P4M`).

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Periods
output application/json
---
{
  nextMonth: |2020-10-05T20:22:34.385Z| + months(1),
  fourMonthPeriod : months(4),
  addNegativeValue: months(-1) + months(2)
}
```

#### Output

```Json
{
  "nextMonth": "2020-11-05T20:22:34.385Z",
  "fourMonthPeriod": "P4M",
  "addNegativeValue": 1
}
```
