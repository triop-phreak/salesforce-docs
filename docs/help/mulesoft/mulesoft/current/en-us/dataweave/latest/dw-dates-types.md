---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e53290a46542daa3e6421d56f62eb7c8adc46debe4a60f9bd44353d5f8f38b8
title: Dates Types (dw::core::Dates)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-dates-types.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-dates-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 385848477ac1bb7289ad9eed5fced954a54646b10d0d429b39f8eaa430011a0a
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

# Dates Types (dw::core::Dates)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>DateFactory</p></td><td><div><div><p><code>type DateFactory = { day: Number, month: Number, year: Number }</code></p></div></div></td><td><div><div><p>Type containing selectable <code>day</code>, <code>month</code>, and <code>year</code> keys and corresponding <code>Number</code> values, such as <code>{day: 21, month: 1, year: 2021}</code>. The fields accept a <code>Number</code> value. Numbers preceded by <code>0</code>, such as <code>01</code>, are not valid.</p></div></div></td></tr><tr><td><p>DateTimeFactory</p></td><td><div><div><p><code>type DateTimeFactory = DateFactory &amp; LocalTimeFactory &amp; Zoned</code></p></div></div></td><td><div><div><p>Type that combines <code>DateFactory</code>, <code>LocalTimeFactory</code>, and <code>Zoned</code> types. For example, <code>{day: 21, month: 1, year: 2021, hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as DateTimeFactory</code> is a valid <code>DateTimeFactory</code> value.</p></div></div></td></tr><tr><td><p>LocalDateTimeFactory</p></td><td><div><div><p><code>type LocalDateTimeFactory = DateFactory &amp; LocalTimeFactory</code></p></div></div></td><td><div><div><p>Type that combines <code>DateFactory</code> and <code>LocalTimeFactory</code> types. For example, <code>{day: 21, month: 1, year: 2021, hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as LocalDateTimeFactory</code> is a valid <code>LocalDateTimeFactory</code> value. The <code>timeZone</code> field is optional.</p></div></div></td></tr><tr><td><p>LocalTimeFactory</p></td><td><div><div><p><code>type LocalTimeFactory = { hour: Number, minutes: Number, seconds: Number }</code></p></div></div></td><td><div><div><p>Type containing selectable <code>hour</code>, <code>minutes</code>, and <code>seconds</code> keys and corresponding <code>Number</code> values, such as <code>{hour: 8, minutes: 31, seconds: 55}</code>. The fields accept any <code>Number</code> value.</p></div></div></td></tr><tr><td><p>TimeFactory</p></td><td><div><div><p><code>type TimeFactory = LocalTimeFactory &amp; Zoned</code></p></div></div></td><td><div><div><p>Type that combines <code>LocalTimeFactory</code> and <code>Zoned</code> types. For example, <code>{hour: 8, minutes: 31, seconds: 55, timeZone : |-03:00|} as TimeFactory</code> is a valid <code>TimeFactory</code> value.</p></div></div></td></tr><tr><td><p>Zoned</p></td><td><div><div><p><code>type Zoned = { timeZone: TimeZone }</code></p></div></div></td><td><div><div><p>Type containing a selectable <code>timeZone</code> key and <code>TimeZone</code> value, such as <code>{ timezone : |-03:00|}</code>.</p></div></div></td></tr></tbody></table>
