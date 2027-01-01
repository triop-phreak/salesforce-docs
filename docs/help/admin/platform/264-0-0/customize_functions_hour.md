---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 699a6a7922b8e13dede8a0cca1f3f62547679beefc8ec93ab284488a047fecc5
title: HOUR
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_hour.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_hour.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fe2286c3b17d8dbba4c2993a487d0cf57a01467b152a31a4b84d401c9b196df
description: Returns the local time hour value without the date in the form of a number from 1 through 24.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# HOUR

Returns the local time hour value without the date in the form of a number from 1 through 24.

## Use

`HOUR(time)` and replace time with a time value or value such as `TIMENOW()`.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example `HOUR(TIMEVALUE(ClosedDate))` displays only the hour in a time field based on the value of the Time Closed field.

`HOUR(TIMEVALUE("17:30:45.125"))` returns 17.