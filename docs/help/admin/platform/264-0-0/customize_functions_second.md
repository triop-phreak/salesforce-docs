---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 011b8a813a7eb32f32bfb1c2dfe000d488a77f11aa0833cdcc264b18ac00dd5e
title: SECOND
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_second.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_second.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b84c0f577b25e459c5570aaa769abc3823b5379f91f166fa826da57b41961369
description: Returns a seconds value in the form of a number from 0 through 60.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# SECOND

Returns a seconds value in the form of a number from 0 through 60.

## Use

`SECOND(time)` and replace time with a time value or value such as `TIMENOW()`.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example `SECOND(ClosedDate)` displays only the seconds in a time field based on the value of the Time Closed field.

`SECOND(TIMEVALUE("17:30:45.125"))` returns 45.