---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cce71fe846df4477d06317cb7933f7ac9ce921f7e542ebfba68e6e933346c935
title: Avoid Integration Parsing Errors from Pricing API Decimal Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pricing_avoid_integration_parsing_errors_from_pricing_api_decimal_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_avoid_integration_parsing_errors_from_pricing_api_decimal_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8d1c60504d5a59b245dc775053f5ebf990cab149e5971e82799e53ef4e9160c
description: The Pricing Connect API returns numeric values in standard decimal notation instead of scientific notation. For example, the API returns 10000000 instead of 1E+7.
products:
  - Cross Cloud
release: "264"
---
# Avoid Integration Parsing Errors from Pricing API Decimal Values

The Pricing Connect API returns numeric values in standard decimal notation instead of scientific notation. For example, the API returns 10000000 instead of 1E+7.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

#### See Also

- [_Salesforce Help_: Pricing Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_limits.htm&language=en_US)