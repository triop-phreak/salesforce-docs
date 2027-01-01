---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c4c0b5912a871c7c54e770da26101d01a9f311be64ec019662d0a59d9f8820a
title: ^ (Exponentiation)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_exponentiation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_exponentiation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d3388d50a450535760bef3b2de09331472abff9eb1ac4b73cff4086994b62e
description: Raises a number to a power of a specified number.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# ^ (Exponentiation)

Raises a number to a power of a specified number.

## Use

number^integer and replace number with a merge field, expression, or another numeric value; replace integer with a merge field that contains an integer, expression, or any integer.

## Tips

Avoid replacing integer with a negative number.

![Number of Employees Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Number of Employees Example

`NumberOfEmployees^4` calculates the number of employees to the 4th power.

![Report Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Report Example `ACTIVE:SUM ^ 2` calculates the number of active Salesforce users to the 2nd power for administration. This formula is a number data type that returns a positive integer.