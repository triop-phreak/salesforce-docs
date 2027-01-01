---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dae9db1f0942200f40858e1ad2a7543403916405b069628471a7574921dae52f
title: Manage Pricing Using Proration and Subscription Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_subscription_pricing_proration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_subscription_pricing_proration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3727f82efb8402d5c7819f6f4bab466cd090a8ac798788050a9e593906ccb6df
description: Use the Proration and Subscription elements in Salesforce Pricing to apply time-based pricing when a customer starts, cancels, or changes a subscription mid-cycle. These elements ensure customers are charged only for the time they ‌use your product or service.
products:
  - Revenue Cloud
release: "264"
---
# Manage Pricing Using Proration and Subscription Elements

Use the Proration and Subscription elements in Salesforce Pricing to apply time-based pricing when a customer starts, cancels, or changes a subscription mid-cycle. These elements ensure customers are charged only for the time they ‌use your product or service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Subscription element calculates the total subscription price based on the input unit price and the pricing term count. When a subscription starts, changes, or ends mid-period, the Proration element calculates a multiplier based on the portion of the period used. This multiplier then adjusts the subscription price, ensuring customers are only priced based on their subscription time.

For example, if a customer starts a subscription to a software service in the middle of a pricing period, they are charged only for the time they ‌use it. If the pricing period is monthly and the customer begins their subscription on the 15th of the month, they are charged only for the remaining 15 days. The full monthly charge is then applied on the first day of the next month.

- **[Configure Proration Settings](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_proration_settings.htm&release=264.0.0&type=5)**  
    Set custom pricing term values to calculate product prices based on your customer's subscription length.
- **[Learn About the Proration Multiplier](https://help.salesforce.com/s/articleView?id=ind.pricing_proration_variables.htm&release=264.0.0&type=5)**  
    The proration multiplier is used to adjust the price of a product or service based on a customer’s usage. This multiplier can be calculated when a customer subscribes to a service partway through a pricing period or when there are changes to the service, such as upgrades, downgrades, or cancellations. The multiplier calculation is based on how long the customer uses the service during the pricing period.
- **[Common Proration Examples](https://help.salesforce.com/s/articleView?id=ind.pricing_subscription_variables.htm&release=264.0.0&type=5)**  
    These examples demonstrate how various proration settings impact the final subscription price for a product with a Selling Model Type of TermDefined.
- **[Configure the Proration and Subscription Element](https://help.salesforce.com/s/articleView?id=ind.pricing_add_the_subscription_price_proration_element.htm&release=264.0.0&type=5)**  
    To calculate time-based pricing, use the Proration and Subscription elements.
- **[Create a Proration Policy for a Subscription](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_proration_policy.htm&release=264.0.0&type=5)**  
    Manage charges for partial subscription periods and choose whether remainders are applied to the first or last pricing period.