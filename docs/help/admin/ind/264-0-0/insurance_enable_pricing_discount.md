---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea2ba44ab6e4722ace706c1b422895344f128c3c97327798a87ef82447ede03c
title: Enable Pricing Discount for a Commercial Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enable_pricing_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enable_pricing_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea901c9d866caf68e1b3ec20bfe5df11fec80f0216f0a44575f315cabb412e61
description: Configure the custom setting that enables ‌pricing discount support in your Lightning web component.
products:
  - Insurance
release: "264"
---
# Enable Pricing Discount for a Commercial Quote

Configure the custom setting that enables ‌pricing discount support in your Lightning web component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Industries managed package.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Next to Insurance Configuration Setup, click **Manage**.
3. Click **New**.
4. For Name, enter `PricingDiscountIntegProcdName`. For Value, enter the name of the integration procedure you configured in [Set Up Pricing Discount for Multiroot Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_pricing_discount.htm&release=264.0.0&type=5 "Pricing Discount is an out-of-the-box solution used for calculating discounts on premiums for multiroot quotes. Your users can set up how discounts are calculated and applied to root-level products during the rating process.").
5. Save your changes.