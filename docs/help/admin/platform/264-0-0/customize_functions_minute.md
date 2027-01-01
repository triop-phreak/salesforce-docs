---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66760597b3d089f0e94a0ed14af6cba9510584f52c4da3d00cfbf6212e4f85ef
title: MINUTE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_minute.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_minute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 970a9033aa8858dedc9a3069797b660b663697bc5585bc400c1ea80aa0636112
description: Returns a minute value in the form of a number from 0 through 60.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# MINUTE

Returns a minute value in the form of a number from 0 through 60.

## Use

`MINUTE(time)` and replace time with a time value or value such as `TIMENOW()`.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example

`MINUTE(TIMEVALUE(ClosedDate))` displays only the minutes in a time field based on the value of the Time Closed field.

`MINUTE(TIMEVALUE("17:30:45.125"))` returns 30.