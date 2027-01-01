---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19fca4b4d46921c2a334bba8d8ea73620d3c29ec1586feb481d6d77143be94c5
title: TIMEVALUE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_timevalue.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_timevalue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2f1b877e871dee31cb7a2111e76d24e62d0f36084a37c78adb40646ea573965
description: Returns the time value without the date, such as business hours.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# TIMEVALUE

Returns the time value without the date, such as business hours.

## Use

`TIMEVALUE(value)` and replace value with a date/time or text value, merge field, or expression.

## Tips

- The displayed value is formatted based on the org’s Locale settings.
- Don’t use `TIMEVALUE` on a time field. A time field’s value is already in time format. For example, for a time field with an API name `timefield__c`, `TIMEVALUE(timefield__c)` doesn’t do anything.
- `TIMEVALUE` converts the input value to the time in GMT. This function doesn’t take the user’s time zone into account.

![Time Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Time Example

TIMEVALUE(ClosedDate) displays a time value based on the value of the Date/Time Closed field.

`TIMEVALUE("17:30:45.125")` returns 5:30 PM.