---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8f576edb05c7d0c6840496c597f9e15a648f2f623a40eb5296858290990ad9
title: Get Tier-Based Rate Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_get_tier_based_rate_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_get_tier_based_rate_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0d9c36f153bf55684844cc9137648f4c28ecf4cfd4a5860fd0c15cc061e6808
description: Select the Rate Adjustment by Tier Resolution Entries lookup table to fetch the tier-based adjustments, and then map the variables to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Get Tier-Based Rate Adjustments

Select the Rate Adjustment by Tier Resolution Entries lookup table to fetch the tier-based adjustments, and then map the variables to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | TierAdjustmentType | The adjustment type for the tier adjustment. |
| Adjustment Value | TierAdjustmentValue | The adjustment value for the adjustment type. |
| Rate Adjustment By Tier ID | RateAdjustmentByTierID | The ID of the rate adjustment by tier record associated with the rate card entry. |
| Lower Bound | TierLowerBound | The minimum number of units for a usage resource. |
| Upper Bound | TierUpperBound | The maximum number of units for a usage resource. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Entry ID | RateCardEntryId | The ID of the rate card entry. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Adjustment By Tier ID | RateAdjustmentByTierID | The ID of the rate adjustment by tier record. |