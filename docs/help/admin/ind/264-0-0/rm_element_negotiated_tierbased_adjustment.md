---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2891f7816c3d8814b6abd143abc750d8de9fa7d521194cb955ac2a752dc2f2dc
title: Negotiated Tier-Based Rate Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiated_tierbased_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbased_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aeb128ac10ed342a4d457ec96e110aa33b1dd7640dd2472bb8ecad119d705c0
description: The Negotiated Tier-Based Rate Adjustment element calculates the negotiated rate for a usage resource based on the defined tiers, applying either a discount or a surcharge.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Tier-Based Rate Adjustment

The Negotiated Tier-Based Rate Adjustment element calculates the negotiated rate for a usage resource based on the defined tiers, applying either a discount or a surcharge.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Let’s assume that you’re consuming 100-GB data for your organization. The unit rate of 1-GB data is US$0.5, and your service provider offers you these tier-based discounts.

- No discount for data consumption of fewer than 10 GB.
- 1% discount for each GB consumed when 11–60 GB of data is consumed.
- 2% discount for each GB consumed when 61–100 GB of data is consumed.

Here’s how the post-negotiation, the discounts are applied and the total amount is calculated.

  
| Quantity | Post Negotiation | Total Rate |
| --- | --- | --- |
| First 10 GB | No discounts applied for the first 10 GB | 10 x 0.5 = $5 |
| Next 50 GB | 10% off for licenses 11–60 GB | 50 x 0.45 = $22.5 |
| Last 40 GB | 20% off for licenses 61–100 GB | 40 x 0.4 = $16 |

- **[Negotiated Tier-Based Adjustment Variables](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbased_rate_adjustment.htm&release=264.0.0&type=5)**  
    Map the variables in the Asset Tier-Based Rate Adjustment 2 lookup table to the relevant context tags.
- **[Add Negotiated Tier-Based Rate Adjustment](https://help.salesforce.com/s/articleView?id=ind.rm_add_negotiated_tierbased_rate_adjustment.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Negotiated Tier-based Rate Adjustment element to your rating procedure.