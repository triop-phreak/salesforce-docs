---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be7ca17cc05a0c4288d94628999197377abfd7bd176e13b8905ba2290beebffa
title: ABS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_abs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_abs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 516c666caa340aa2059b099cb05012b9419dd0619a1e4b32070a82f7e1243106
description: Calculates the absolute value of a number. The absolute value of a number is the number without its positive or negative sign.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# ABS

Calculates the absolute value of a number. The absolute value of a number is the number without its positive or negative sign.

## Use

ABS(number) and replace number with a merge field, expression, or other numeric value that has the sign you want removed.

![Revenue Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Revenue Example

`ABS(ExpectedRevenue)` calculates the positive value of the Expected Revenue amount regardless of whether it’s positive or negative.