---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68b15d35255a93b3fa3749ae58a0d43f7b1169a752a3cdd2b264bfe51685e5bf
title: TIMENOW
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_timenow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_timenow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ab6ffb584bc06e379ffa87841479f0a187827a89d4c41e29cd10913dd30c77
description: Returns a time value in GMT representing the current moment. Use this function instead of the NOW function if you only want to track time, without a date.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# TIMENOW

Returns a time value in GMT representing the current moment. Use this function instead of the NOW function if you only want to track time, without a date.

## Use

`TIMENOW()`

## Tips

- Do not remove the parentheses.
- Keep the parentheses empty. They do not need to contain a value.
- Use [TODAY](https://help.salesforce.com/s/articleView?id=platform.customize_functions_today.htm&release=264.0.0&type=5 "Returns the current date as a date data type.") if you prefer to use a date field.
- The displayed value is based on the organization’s Locale settings.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example `IF(ISPICKVAL( Rating , "Hot"), TIMENOW(), TIMEVALUE(CreatedDate))`

This formula checks to see if a lead is rated “Hot” and if so, returns the current time. Otherwise it returns the time since someone created the lead.