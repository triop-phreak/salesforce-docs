---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3582edb4dfea6072dbc5fa7dc757e07d3f80756484f16c3ca98f1552973ec3fb
title: ADDMONTHS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_addmonths.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_addmonths.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fa0dfe114bd526d2f8b72727ab8db26658ac4f0c535db96946ffb26456dc265
description: Returns the date that is the indicated number of months before or after a specified date. If the specified date is the last day of the month, the resulting date is the last day of the resulting month. Otherwise, the result has the same date component as the specified date.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# ADDMONTHS

Returns the date that is the indicated number of months before or after a specified date. If the specified date is the last day of the month, the resulting date is the last day of the resulting month. Otherwise, the result has the same date component as the specified date.

## Use

`ADDMONTHS` (date, num) and replace date with the start date and num with the number of months to be added.

![Generic Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Generic Example `ADDMONTHS (StartDate, 5)`

Adds 5 months to the start date. For example, if the start date is September 20, 2017, the resulting date is February 20, 2018, If the start date is September 30, 2017, the resulting date is February 28, 2018.