---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6459455cb1b2ab8892400c21a80e9e680cc5b13be1c1e004613f80ce9bf228dd
title: Negotiated Volume-Based Rate Adjustment for Binding Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotited_volumebasedadjustment_bindingobject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotited_volumebasedadjustment_bindingobject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47e8eaa926207f4109b3b9430e1c2e76a8e0ae190e489e64af46d560ce54d30f
description: Use the Negotiated Volume-Based Rate Adjustment element to fetch the volume-based rate adjustment related to the binding object ID specified in the decision table along with other input values.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Volume-Based Rate Adjustment for Binding Object

Use the Negotiated Volume-Based Rate Adjustment element to fetch the volume-based rate adjustment related to the binding object ID specified in the decision table along with other input values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Negotiated Volume-Based Adjustment Variables

Map the variables in the Binding Object Volume-Based Rate Adjustment 2 lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
|   |   |   |
| Binding Object Rate Card Entry ID | BindingObjectTierRateCardEntry\_\_std | The ID of the rate card entry of type Tier. |
| Lower Bound | OverageQuantity | The minimum number of units for a usage product. |
| Upper Bound | OverageQuantity | The maximum number of units for a usage product. |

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