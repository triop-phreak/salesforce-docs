---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e45e4649fb3fd0c2d7c02eee6c8030298948e2bbb49c7e1cc383356dea06f99
title: days
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-periods-functions-days.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-periods-functions-days
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65c4f231f3b4cc1f0c523c46dd6f6a80683178f1a0dc73448e969640f9057a82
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

# days

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## days(nDays: Number): Period

Creates a Period value from the provided number of days.

The function applies the `period` function to input that is a whole number and the `duration`
function to decimal input.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>nDays</code></p></td><td><p>The number of hours as a whole or decimal number. A positive or negative number is valid.</p></td></tr></tbody></table>

### Example

This example shows how `days` behaves with different inputs. It adds and subtracts hours from
DateTime values. It also converts the decimal value `4.555` into a number of hours, minutes, and
second in the Period format (`PT109H19M12S`) and the whole number `4` into a number of days in the
Period format (`P4D`).

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Periods
output application/json
---
{
   tomorrow: |2020-10-05T20:22:34.385Z| + days(1),
   yesterday: |2020-10-05T20:22:34.385Z| - days(1),
   decimalDaysPlusQuarter:  |2020-10-05T00:00:00.000Z| + days(0.25),
   decimalDaysPlusHalf:  |2020-10-05T00:00:00.000Z| + days(0.5),
   decimalDaysPlusThreeQuarters:  |2020-10-05T00:00:00.000Z| + days(0.75),
   decimalInputAsPeriod : days(4.555),
   fourDayPeriod: days(4),
   negativeValue: days(-1)
}
```

#### Output

```Json
{
   "tomorrow": "2020-10-06T20:22:34.385Z",
   "yesterday": "2020-10-04T20:22:34.385Z",
   "decimalDaysPlusQuarter": "2020-10-05T06:00:00Z",
   "decimalDaysPlusHalf": "2020-10-05T12:00:00Z",
   "decimalDaysPlusThreeQuarters": "2020-10-05T18:00:00Z",
   "decimalInputAsPeriod": "PT109H19M12S",
   "fourDayPeriod": "P4D",
   "negativeValue": "P-1D"
}
```
