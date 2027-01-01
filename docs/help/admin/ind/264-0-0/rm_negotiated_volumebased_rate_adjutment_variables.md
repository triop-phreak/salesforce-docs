---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611e25542829031877f938384d699ca8ae38441fe26607fa896f0731668b3a61
title: Negotiated Volume-Based Rate Adjustment Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_negotiated_volumebased_rate_adjutment_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_negotiated_volumebased_rate_adjutment_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa3bd20645c0797b3cd43ef716d6918b7212d3f497444ca7b72a6ad46382519a
description: Map the variables in the Asset Volume-based Rate Adjustment 2 lookup table to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Volume-Based Rate Adjustment Variables

Map the variables in the Asset Volume-based Rate Adjustment 2 lookup table to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag Description |
| --- | --- | --- |
| Asset Rate Card Entry: Asset ID | BindingObjectTierRateCardEntry\_\_std | The ID of the Binding Object Rate Card Entry of type Tier. |
| Lower Bound | OverageQuantity | The minimum number of units for a usage product for a tier. |
| Upper Bound | OverageQuantity | The maximum number of units for a usage product for a tier. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | Create a custom tag | Enter the adjustment type applicable to the usage resource. |
| Adjustment Value | Create a custom tag | Enter the adjustment value applicable to the usage resource. |
| Rate Card Entry: Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Quantity | OverageQuantity | Specify the quantity that’s consumed over the granted quantity. |
| Input Unit Rate | NetUnitRate | The rate details of the usage resource. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |
| Is Tier Negotiated | IsTierNegotiated | Specify whether the Rate Card Entry of type Tier is negotiated. |