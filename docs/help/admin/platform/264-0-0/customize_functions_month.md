---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 144cc97fd004c5d03510ae3ddf78c4abbd1d22c7a273bef7543055e708cda9aa
title: MONTH
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_month.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_month.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f38b5279d35f57d22f1a581912ddbe71cc1b0f53962cc8f19dde58247b408131
description: Returns the month, a number from 1 (January) through 12 (December) in number format of a given date.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# MONTH

Returns the month, a number from 1 (January) through 12 (December) in number format of a given date.

## Use

`MONTH(date)` and replace date with the field or expression for the date containing the month you want returned.

![SLA Expiration Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

SLA Expiration Example

`MONTH(SLAExpirationDate__c)` returns the month that your service-level agreement expires. This example uses a custom date field called SLA Expiration Date.

![Current Month Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Current Month Example

`MONTH(TODAY())` returns the current month in a number format. For example, the month of February would be the value “2.”