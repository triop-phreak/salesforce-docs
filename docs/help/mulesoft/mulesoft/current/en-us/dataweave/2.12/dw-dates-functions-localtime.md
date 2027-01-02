---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2475e4d6053d5f5036644dbfe4d6a5a078947ea343a3bb9d9a22f95542ffb3a1
title: localTime
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-dates-functions-localtime.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-dates-functions-localtime
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4cf1be544123fa61e39b3acdd8f0a6a6c70e0e736bdeafa87006be31d4c9bd7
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

# localTime

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## localTime(parts: LocalTimeFactory): LocalTime

Creates a `LocalTime` value from values specified for `hour`, `minutes`, and `seconds` fields.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>parts</code></p></td><td><div><div><p><code>Number</code> values for <code>hour</code>, <code>minutes</code>, and <code>seconds</code> fields. Valid values are 0 through 23 for the <code>hour</code>, 0 through 59 for <code>minutes</code>, and 0 through 59 (including decimals, such as 59.99) for <code>seconds</code> fields. You can specify the name-value pairs in any order, but the output is ordered as a default <code>LocalTime</code> value, such as <code>10:10:10</code>. The input fields are parts of a <code>LocalDateTimeFactory</code> type.</p></div></div></td></tr></tbody></table>

### Example

This example shows how to create a value of type `LocalTime`.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
  newLocalTime: localTime({ hour: 12, minutes: 30, seconds: 40})
}
```

#### Output

```Json
{
   "newLocalTime": "12:30:40"
}
```
