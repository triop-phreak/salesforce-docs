---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 450ed68ba6ccc3215f13b55af4667973ed23d66d644c26371609b7a4e7ea91ae
title: now
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-core-functions-now.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-core-functions-now
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9edb8a2695724ac7f79c80e145e71ff1e1f198d999e74fcc7a4f5faf35d5e1e4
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

# now

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## now(): DateTime

Returns a `DateTime` value for the current date and time. DataWeave delegates to Java
`ZonedDateTime.now()`, so the precision of the returned value depends on the underlying JVM and
operating system.

### Example

This example uses `now()` to return the current date and time as a `DateTime` value. It also shows
how to return a date and time in a specific time zone. Java 17 time zones are supported.

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
   nowCalled: now(),
   nowCalledSpecificTimeZone: now() >> "America/New_York"
}
```

#### Output

```JSON
{
  "nowCalled": "2019-08-26T13:32:10.64-07:00",
  "nowCalledSpecificTimeZone": "2019-08-26T16:32:10.643-04:00"
}
```

### Example

This example shows uses of the `now()` function with valid selectors. It also shows how to get the
epoch time with `now() as Number`. For additional examples, see
[Date and Time (dw::Core Types)](https://docs.mulesoft.com/dataweave/latest/dataweave-types#dw_type_dates).

#### Source

```DataWeave
%dw 2.0
output application/json
---
{
  now: now(),
  epochTime : now() as Number,
  nanoseconds: now().nanoseconds,
  milliseconds: now().milliseconds,
  seconds: now().seconds,
  minutes: now().minutes,
  hour: now().hour,
  day: now().day,
  month: now().month,
  year: now().year,
  quarter: now().quarter,
  dayOfWeek: now().dayOfWeek,
  dayOfYear: now().dayOfYear,
  offsetSeconds: now().offsetSeconds,
  formattedDate: now() as String {format: "y-MM-dd"},
  formattedTime: now() as String {format: "hh:m:s"}
}
```

#### Output

```JSON
{
  "now": "2019-06-18T16:55:46.678-07:00",
  "epochTime": 1560902146,
  "nanoseconds": 678000000,
  "milliseconds": 678,
  "seconds": 46,
  "minutes": 55,
  "hour": 16,
  "day": 18,
  "month": 6,
  "year": 2019,
  "quarter": 2,
  "dayOfWeek": 2,
  "dayOfYear": 169,
  "offsetSeconds": -25200,
  "formattedDate": "2019-06-18",
  "formattedTime": "04:55:46"
}
```
