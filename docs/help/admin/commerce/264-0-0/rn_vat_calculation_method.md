---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbd5f4089efc11bcfd561aa2ffdac27d14dd02879e1414a11b02cb808499336b
title: Do More with VAT Calculation Method for Taxation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_vat_calculation_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_vat_calculation_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8095874ae3155073b33c2bae56c8dd14ae0bfb46f350d3c3e6fab8eac7500274
description: B2C Commerce now supports tax calculation and rounding based on tax groups. You can now calculate tax and use rounding based on tax groups. The calculation method uses a new Tax Rounding Level site preference called Group. The tax groups are exposed via OCAPI and Script API to support customization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Do More with VAT Calculation Method for Taxation

B2C Commerce now supports tax calculation and rounding based on tax groups. You can now calculate tax and use rounding based on tax groups. The calculation method uses a new Tax Rounding Level site preference called Group. The tax groups are exposed via OCAPI and Script API to support customization.

The update includes:

- A new tax rounding level site preference called Group.
- The tax groups are exposed via OCAPI and Script API to support customization.
- If an order was created with price rounding `Policy = Group`, the grouped taxation shows on the Business Manager order details page.

How: To enable rounding per grouped tax rate, in Business Manager Site Preferences, set the Order Item Price Rounding Policy to GROUP.

To ensure a tax rate of zero for promotion line items, in Business Manager select **Merchant Tools** | **Site Preferences** | **Pricing and Promotions** and set the Discount Taxation to Tax Products and Shipping Only Based on Adjusted Price.