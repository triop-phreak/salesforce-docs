---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7f5dc22329229a6a432731365809a1917ddb07932ae6fea52637b3c12a7c11
title: "* (Multiply)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_multiply.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_multiply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 462421c7178a47cabd0369bdc76762177f1864dd5ebc9401258a9e3c5d892cfb
description: Multiplies its values.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# \* (Multiply)

Multiplies its values.

## Use

`value1 * value2` and replace each value with merge fields, expressions, or other numeric values.

![Consulting Days Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Consulting Days Example

This formula calculates the number of consulting days times 1200 given that this formula field is a currency data type and consulting charges a rate of $1200 per day. Consulting Days is a custom field.

`Consulting_Days__c * 1200`

![Report Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Report Example

`RowCount * AGE:AVG` calculates the record count times the average age value of your report. This formula is a number data type that returns a positive or negative integer or decimal.