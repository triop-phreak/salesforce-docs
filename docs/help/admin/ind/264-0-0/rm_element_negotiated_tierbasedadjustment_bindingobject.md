---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4c8aad3e4d133d28633b71401784cad28c9f8968c9b981d5782e715e8b2868
title: Negotiated Tier-Based Rate Adjustment for Binding Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiated_tierbasedadjustment_bindingobject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbasedadjustment_bindingobject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edf52a8e1530eabd3e621200797d24403a0cae2ff04f189887822585c9a59de4
description: Use the Negotiated Tier-Based Rate Adjustment element to fetch the tier-based rate adjustment with bound range related to the binding object ID specified in the decision table along with other input values.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Tier-Based Rate Adjustment for Binding Object

Use the Negotiated Tier-Based Rate Adjustment element to fetch the tier-based rate adjustment with bound range related to the binding object ID specified in the decision table along with other input values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Negotiated Tier-Based Adjustment Variables

Map the variables in the Binding Object Tier-based Rate Adjustment 2 lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Card Entry: Binding Object ID | BindingObject\_\_std | The ID of the binding object record that's related to the sellable product that the usage resource is associated with. |
| Rate Card Entry ID | TierRateCardEntry | The ID of the Rate Card Entry of type Tier. |
| Start Date | RatingDecisionDateTime | The start date of the transaction. |
| End Date | RatingDecisionDateTime | The end date of the transaction. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | Create a custom tag | The adjustment type. |
| Adjustment Value | Create a custom tag | The adjustment value. |
| Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Quantity | OverageQuantity | Specify the quantity of the line items used in the transaction. |
| Input Unit Rate | NetUnitRate | The rate details of the usage resource. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |
| Is Tier Negotiated | IsTierNegotiated | Specify if the Rate Card Entry of type Tier is negotiated. |