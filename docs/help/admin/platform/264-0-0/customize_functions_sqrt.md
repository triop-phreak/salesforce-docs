---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8448ca86d3c347f5424aa50e17c9f076651ef4cbfe90bdf6d2badec5f455213
title: SQRT
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_sqrt.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_sqrt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb941f85921d5421675ec9ab97fac0f369305d31e819c9a653add8c0a52c0308
description: Returns the positive square root of a given number.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# SQRT

Returns the positive square root of a given number.

## Use

`SQRT(number)` and replace number with the field or expression you want computed into a square root.

## Tips

- Calculating the square root of a negative number results in an error on the detail page.
- Avoid division by zero errors by including an IF function such as: `IF(Amplitude__c >= 0, SQRT(Amplitude__c), null)`.

![Square Root Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Square Root Example

`SQRT(25)` returns the square root of 25, which is 5.

![Amplitude Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Amplitude Example

`SQRT(Amplitude__c)` returns the square root of a custom number field representing the amplitude of an earthquake.