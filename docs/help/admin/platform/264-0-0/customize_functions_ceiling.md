---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e523d22350a6ddc1d08c8aac129fbad2e7b8f30e1fc2ff1d70a5a1f3222bc6d0
title: CEILING
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_ceiling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_ceiling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf68af50e27b92004b48fd5fcce92706003f242d4d87502c7cd47dcaa6bd969a
description: Rounds a number up to the nearest integer, away from zero if negative.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# CEILING

Rounds a number up to the nearest integer, away from zero if negative.

## Use

`CEILING(number)` and replace number with the field or expression you want rounded.

![Formula Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Formula Example

`CEILING(2.5)` returns 3, which is 2.5 rounded up to the nearest integer.

`CEILING(-2.5)` returns -3, which is -2.5 rounded away from zero for a negative number.