---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 267005bc2d87dcc62c28f03e503cb92d33a689ed2fd23f17cbe06212be72007c
title: Volume-Based Rate Discount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_volume_based_rate_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_volume_based_rate_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46230be72d8cd8a4913c011f00d35c7bbccd24965f33ec6e68e38c5af0f7cf03
description: The Volume-Based Rate Discount element calculates the usage resource rate based on the discounts configured for the quantities consumed.
products:
  - Revenue Cloud
release: "264"
---
# Volume-Based Rate Discount

The Volume-Based Rate Discount element calculates the usage resource rate based on the discounts configured for the quantities consumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

For example, create rating rules for a usage resource that’s eligible for a 25% discount for 100 MBs or more units consumed over the granted limits. And a customer consumes 150 MBs.

- **[Volume-Based Rate Discount Variables for Non-Negotiable Rates](https://help.salesforce.com/s/articleView?id=ind.rm_element_volume_based_rate_discount_variables.htm&release=264.0.0&type=5)**  
    To calculate non-negotiable rates, use the RateManagementContext context definition and relate the Volume-Based Rate Discount element with the Rate Adjustment by Volume Entries 2 lookup table.
- **[Volume-Based Rate Discount Variables for Negotiable Rates](https://help.salesforce.com/s/articleView?id=ind.rm_element_volume_based_rate_discount_variables_negotiable_rates.htm&release=264.0.0&type=5)**  
    To calculate negotiable rates, relate the Volume-Based Rate Discount element with the Volume-based Rate Adjustment by Rate Card Entry ID lookup table.
- **[Add the Volume-Based Rate Discount Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_volume_based_rate_discount.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Volume-Based Rate Discount element to your rating procedure.