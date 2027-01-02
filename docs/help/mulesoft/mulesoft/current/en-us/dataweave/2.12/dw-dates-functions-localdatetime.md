---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ffa416225c0e527a0662886808154bab2805bd61a0d77a399e0860c5ca27a2e
title: localDateTime
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-dates-functions-localdatetime.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-dates-functions-localdatetime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc96229cddfd36f7d87ecebe6e093a39d98151b57c323644bdba9f906a25235d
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

# localDateTime

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## localDateTime(parts: LocalDateTimeFactory): LocalDateTime

Creates a `LocalDateTime` value from values specified for `year`, `month`, `day`, `hour`, `minutes`,
and `seconds` fields.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>parts</code></p></td><td><div><div><p><code>Number</code> values for <code>year</code>, <code>month</code>, <code>day</code>, <code>hour</code>, <code>minutes</code>, and <code>seconds</code> fields. Valid values are numbers between 1 and 12 for the <code>month</code>, 1 through 31 for the <code>day</code>, 0 through 23 for the <code>hour</code>, 0 through 59 for <code>minutes</code>, and 0 through 59 (including decimals, such as 59.99) for <code>seconds</code> fields. You can specify the name-value pairs in any order, but the output is ordered as a default <code>LocalDateTime</code> value, such as <code>2012-10-11T10:10:10</code>. The input fields are parts of a <code>LocalDateTimeFactory</code> type.</p></div></div></td></tr></tbody></table>

### Example

This example shows how to create a value of type `LocalDateTime`.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
    newLocalDateTime: localDateTime({year: 2012, month: 10, day: 11, hour: 12, minutes: 30, seconds: 40})
}
```

#### Output

```Json
{
   "newLocalDateTime": "2012-10-11T12:30:40"
}
```
