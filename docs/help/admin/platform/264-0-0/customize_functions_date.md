---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982f001029ee48350948ae7d0b73a08dd923099497ebedc0bf01832cbec34c06
title: DATE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 648f4f7a928e426cf3ea3e714f925ca20a6b7844dc23255517eaa97c5d583d0a
description: Returns a date value from the year, month, and day values you enter. Salesforce displays an error on the detail page if the value of the DATE function in a formula field is an invalid date, such as February 29 in a non-leap year.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# DATE

Returns a date value from the year, month, and day values you enter. Salesforce displays an error on the detail page if the value of the DATE function in a formula field is an invalid date, such as February 29 in a non-leap year.

## Use

`DATE(year,month,day)` and replace year with a four-digit year, month with a two-digit month, and day with a two-digit day.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example `DATE(2005, 01, 02)` creates a date field of January 2, 2005.