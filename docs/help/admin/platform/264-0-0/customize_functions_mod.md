---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef4faf6e13ad4db8f113bbb17d4436fe094a11fb6e095762caceb59f28f73b07
title: MOD
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_mod.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_mod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1943d73e1e04ebec28ff51d8de60d35a17b2b202670caeb3b753187f333e651
description: Returns a remainder after a number is divided by a specified divisor.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# MOD

Returns a remainder after a number is divided by a specified divisor.

## Use

`MOD(number, divisor)` and replace number with the field or expression you want divided; replace divisor with the number to use as the divisor.

![Scheduling Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Scheduling Example

`MOD(3, 3)` returns 0

`MOD(4, 3)` returns 1

`MOD(123, 100)` returns 23

To prevent users from scheduling meetings on a Saturday or Sunday, use a validation rule to apply a custom date field called My Date.

`CASE(MOD(My_Date__c - DATE(1900, 1, 7), 7), 0, 0, 6, 0, 1) = 0`

This example displays the following error message when the value of My Date is not Monday through Friday: “My Date is not a weekday.”