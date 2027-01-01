---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b15eee7ad858aacd3d0900b23229ca706ed0b3ac0510307d2bb7fdbe10f7caa3
title: Tier-Based Rate Discount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_tier_based_rate_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_tier_based_rate_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dafccad69c214df305388b27ba3572e7340c5515b1b4895c289cef716791940
description: The Tier-Based Rate Discount element determines the discount for a usage resource based on the quantity consumed.
products:
  - Revenue Cloud
release: "264"
---
# Tier-Based Rate Discount

The Tier-Based Rate Discount element determines the discount for a usage resource based on the quantity consumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

The tier-based rate discount element is similar to the volume-based rate discount element in terms of usage. The primary difference is that a standard flat discount rate is applied to all usage resources when you use the volume-based rate discount element. When you use the tier-based rate discount method, you define a range-based discount for the usage resource based on the quantity consumed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Let’s assume that you’re consuming 100-GB data for your organization. The unit rate of 1-GB data is US$0.5, and your service provider offers you these tier-based discounts.

- No discount for data consumption of fewer than 10 GB.
- 10% discount for each GB data consumed when 11–60 GB are consumed.
- 20% discount for each GB data consumed when 61–100 GB are consumed.

Here’s how the discounts are applied, and the total amount is calculated.

  
| Quantity | Discounts Applied | Total Rate |
| --- | --- | --- |
| First 10 GB | No discounts applied for the first 10 GB | 10 x 0.5 = $5 |
| Next 50 GB | 10% off for licenses 11–60 GB | 50 x 0.45 = $22.5 |
| Last 40 GB | 20% off for licenses 61–100 GB | 40 x 0.4 = $16 |

- **[Add the Tier-Based Rate Discount Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_tier_based_rate_discount.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Tier-Based Rate Discount element to your rating procedure.