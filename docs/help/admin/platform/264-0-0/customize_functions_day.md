---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a845ef447a8157b50506f6b35ca8440a8072b361bc2d315c485491d9875d2486
title: DAY
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_day.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_day.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f71d1959b6f263472e25c8c81a2b4d83849f098597619177d5221032db0f7edd
description: Returns a day of the month in the form of a number from 1 through 31.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# DAY

Returns a day of the month in the form of a number from 1 through 31.

## Use

`DAY(date)` and replace date with a date field or value such as TODAY().

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example `DAY(Code_Freeze__c)` returns the day in your custom code freeze date. Note this function doesn't work on date/time fields.