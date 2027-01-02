---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f979e373e4af3564b7d195d958f7fee8ccbd6c33d3943de032f786d91c25ddc1
title: atBeginningOfHour
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-dates-functions-atbeginningofhour.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-dates-functions-atbeginningofhour
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1fb2af553c64f2868470a089f7ac6a470e5f677fde64daa0ff5e0983b0a43d4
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

# atBeginningOfHour

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## atBeginningOfHour(dateTime: DateTime): DateTime

Returns a new `DateTime` value that changes the `Time` value in the input to the beginning of the
specified _hour_.

The minutes and seconds in the input change to `00:00`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>dateTime</code></p></td><td><div><div><p>The <code>DateTime</code> value to reference.</p></div></div></td></tr></tbody></table>

### Example

This example changes the `Time` value within the `DateTime` input to the beginning of the specified
_hour_.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
   "atBeginningOfHourDateTime": atBeginningOfHour(|2020-10-06T18:23:20.351-03:00|)
}
```

#### Output

```Json
{
 "atBeginningOfHourDateTime": "2020-10-06T18:00:00-03:00"
}
```

## atBeginningOfHour(localDateTime: LocalDateTime): LocalDateTime

Returns a new `LocalDateTime` value that changes the `Time` value in the input to the beginning of
the specified _hour_.

The minutes and seconds in the input change to `00:00`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>localDateTime</code></p></td><td><div><div><p>The <code>LocalDateTime</code> value to reference.</p></div></div></td></tr></tbody></table>

### Example

This example changes the `Time` value within the `LocalDateTime` input to the beginning of the
specified hour.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
   "atBeginningOfHourLocalDateTime": atBeginningOfHour(|2020-10-06T18:23:20.351|)
}
```

#### Output

```Json
{
 "atBeginningOfHourLocalDateTime": "2020-10-06T18:00:00"
}
```

## atBeginningOfHour(localTime: LocalTime): LocalTime

Returns a new `LocalTime` value that changes its value in the input to the beginning of the
specified _hour_.

The minutes and seconds in the input change to `00:00`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>localTime</code></p></td><td><div><div><p>The <code>LocalTime</code> value to reference.</p></div></div></td></tr></tbody></table>

### Example

This example changes the `LocalTime` value to the beginning of the specified hour.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
   "atBeginningOfHourLocalTime": atBeginningOfHour(|18:23:20.351|)
}
```

#### Output

```Json
{
 "atBeginningOfHourLocalTime": "18:00:00"
}
```

## atBeginningOfHour(time: Time): Time

Returns a new `Time` value that changes the input value to the beginning of the specified _hour_.

The minutes and seconds in the input change to `00:00`.

_Introduced in DataWeave version 2.4.0._

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>time</code></p></td><td><div><div><p>The <code>Time</code> value to reference.</p></div></div></td></tr></tbody></table>

### Example

This example changes the `Time` value to the beginning of the specified hour.

#### Source

```DataWeave
%dw 2.0
import * from dw::core::Dates
output application/json
---
{
   "atBeginningOfHourTime": atBeginningOfHour(|18:23:20.351-03:00|)
}
```

#### Output

```Json
{
 "atBeginningOfHourTime":  "18:00:00-03:00"
}
```
