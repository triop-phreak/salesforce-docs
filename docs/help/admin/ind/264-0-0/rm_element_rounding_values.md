---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 972c62b4335a1ad44d420131b143a46827aab10694a16b3ced6cac4d9a021037
title: Rounding Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_rounding_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_rounding_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae46b918d9ab247c2b92de14ad7313fba0d0adb133b7ffbf9745d3345fbb29c8
description: The Rounding Values element assists in precisely calculating the rate of a usage resource by using rounding rules.
products:
  - Revenue Cloud
release: "264"
---
# Rounding Values

The Rounding Values element assists in precisely calculating the rate of a usage resource by using rounding rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- The Rounding Values element sets the rounding precision for an org that doesn’t have multicurrency enabled. When multicurrency is enabled, the org's settings determine the precision, and you can adjust decimal places for each currency through Manage Currencies in Setup. See [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5&language=en_US).
- The Rounding Values element determines the currency values for the outputs of preceding rating elements such as Manual Rate Discount and Volume-Based Rate Discount.

Here are the rounding rules.

Round Up

Apply this rule to round up the currency value of a resource to the nearest higher value. For example, if a storage unit costs US$1.7, use the round up rule to adjust the rate to $2.

Round Down

Apply this rule to round down the currency value of a resource to the nearest lower value. For example, if a storage unit costs $1.30, use the round down rule to adjust the rate to $1.

Half Up

Apply this rule to round up the currency value of a resource to the nearest number based on the decimal value. For example, if a storage unit costs $1.45 and you select the Half Up rule, the rate is adjusted to $1.5. However, if the storage unit costs $1.20, then the rate is adjusted to $1.

![Rounding Values element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_rounding_values.jpg)

- **[Add the Rounding Values Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_rounding_values.htm&release=264.0.0&type=5)**  
    Use the Rounding Values element to ensure that all rating elements added to the rating procedure work for different currencies in a single currency org.