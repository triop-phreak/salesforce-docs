---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3587b981f4f5bb6ccc368f89c21c283e32dbaaab2787732a170dda41a5af68e4
title: Apply Price Rounding Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_rounding_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_rounding_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0211e18117c89741ede278c4f1acffee559ea951ac676d192dc95eb8d113dfa
description: Precisely calculate the price of your product using Rounding Values in your pricing procedure to ensure accurate pricing amounts.
products:
  - Revenue Cloud
release: "264"
---
# Apply Price Rounding Values

Precisely calculate the price of your product using Rounding Values in your pricing procedure to ensure accurate pricing amounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Rounding ensures that financial calculations use the correct number of decimal places for the currency, rounding results up or down based on the applied rounding rule. The rounding rules applied are:

- Round Up: This rule rounds the currency value of an item to the nearest higher value. For example, if a pen costs US$1.60, applying this rule adjusts the price to $2.
- Round Down: This rule rounds the currency value of an item to the nearest lower value. For example, if a pen costs $1.60, applying this rule adjusts the price to $1.
- Half Up: This rule rounds the currency value of an item to the nearest number based on its decimal value. For example, if a pen costs $1.45 and you select the Half Up rule, the price adjusts to $1.50. However, if the pen costs $1.20, the price adjusts to $1.00.

For single-currency orgs, the Rounding Values element sets the rounding precision by using the precision input parameter. If no precision value is passed, the element returns the input value unchanged, without rounding.

If multicurrency is enabled, the Rounding Values element ignores the precision input parameter and automatically applies the decimal places defined in your Manage Currencies settings. The element uses the decimal places defined for the currency passed through CurrencyIsoCode context tag. If CurrencyIsoCode isn't explicitly passed, the element uses the default CurrencyIsoCode value from the user info. See [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&type=5&language=en_US).

In addition to setting overall precision, the Rounding Values element also plays a crucial role in determining the final currency outputs from preceding pricing elements, such as Manual Discount and Volume Discount.

- **[Use the Rounding Values Element](https://help.salesforce.com/s/articleView?id=ind.pricing_apply_the_rounding_values_element.htm&release=264.0.0&type=5)**  
    Use the Rounding Values element to ensure that the output of any pricing element in a pricing procedure is rounded to the specified decimal place.