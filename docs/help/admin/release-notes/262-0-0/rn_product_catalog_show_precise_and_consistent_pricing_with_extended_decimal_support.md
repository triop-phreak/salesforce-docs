---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f0c8ae50e2e35b8727402a3d2768909bd99e206025926f1049329b2259e185
title: Show Precise and Consistent Pricing with Extended Decimal Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_catalog_show_precise_and_consistent_pricing_with_extended_decimal_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_show_precise_and_consistent_pricing_with_extended_decimal_support.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f057e55ea6b81de979f7c523650cb78409dd3b0c07b0d29e6acb1effa884a2db
description: Configure up to six decimal places to standardize unit-level prices and discount fields that appear on Product Discovery, Quote, and Order pages. This formatting makes sure that prices show consistently across the user interface without changing the underlying database values. Previously, these pages inconsistently showed either full database values or values truncated to two decimal places.
products:
  - Cross Cloud
release: "262"
---
# Show Precise and Consistent Pricing with Extended Decimal Support

Configure up to six decimal places to standardize unit-level prices and discount fields that appear on Product Discovery, Quote, and Order pages. This formatting makes sure that prices show consistently across the user interface without changing the underlying database values. Previously, these pages inconsistently showed either full database values or values truncated to two decimal places.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth, Revenue Cloud Advanced, or Revenue Cloud Billing license.

**How:** Turn on Decimal Places for Unit Price from the Revenue Settings page. After you turn on the setting, enter the number of decimal places that you want to configure.