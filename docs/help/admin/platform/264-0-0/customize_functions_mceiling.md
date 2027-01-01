---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f82c460fb80e0073bcb233f003415f5efd43a58ce393f047cabf82c77474940a
title: MCEILING
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_mceiling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_mceiling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47dd3d4be33ffe72d4087a6fc9b734bc1ac34ced17f13d0a0f253547bc7a22ad
description: Rounds a number up to the nearest integer, towards zero if negative.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# MCEILING

Rounds a number up to the nearest integer, towards zero if negative.

## Use

`MCEILING(number)`

![Rounding Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Rounding Example

`MCEILING(2.5)` returns 3, which is 2.5 rounded up to the nearest integer.

`MCEILING(-2.5)` returns -2, which is -2.5 rounded up towards zero for a negative number.