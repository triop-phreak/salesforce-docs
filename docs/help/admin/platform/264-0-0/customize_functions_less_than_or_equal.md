---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 926a1808015fadb4fc2cf4c2132c88598cc8f6d484a8ca272f6d63225e968b10
title: <= (Less Than or Equal)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_less_than_or_equal.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_less_than_or_equal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a015c58a0026f409237db3d1eb0379f1a0072654a68a2879fb54fbb0eca19d47
description: Evaluates if a value is less than or equal to the value that follows this symbol.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# <= (Less Than or Equal)

Evaluates if a value is less than or equal to the value that follows this symbol.

## Use

value1 <= value2 and replace each `value` with merge fields, expressions, or other numeric values.

![Revenue Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Revenue Example

`IF(AnnualRevenue <= 1000000, 1, 2)` assigns the value 1 with revenues less than or equal to one million and the value 2 with revenues greater than one million.