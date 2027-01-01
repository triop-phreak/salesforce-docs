---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f0286b568e62ff9c58539452edecba15c58c99ec5cf6c9303b58f549b64d59e
title: Negotiated Base Rate for Binding Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiated_baserate_bindingobject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_baserate_bindingobject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89e6532518528362a1bcb726ece98df35127687df2d4db8b42cb025d0b19449b
description: Use the Negotiated Base Rate element to calculate the negotiated target-specific rates. The negotiated base rate element uses the Binding Object Rate lookup table to determine if rates were negotiated. If rates weren't negotiated, the element uses base rates.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Base Rate for Binding Object

Use the Negotiated Base Rate element to calculate the negotiated target-specific rates. The negotiated base rate element uses the Binding Object Rate lookup table to determine if rates were negotiated. If rates weren't negotiated, the element uses base rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Negotiated Base Rate Variables

Map the variables in the Binding Object Rate 2 lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Card Entry ID | BindingObject\_\_std | The ID of the binding object rate card entry record that's related to the sellable product that the usage resource is associated with. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Negotiated Rate | Create a custom tag | The negotiated rate applied to the base rate of the usage resource under the asset. |
| Rate Card Entry: Rate | Create a custom tag | The original rate derived from the rate card entry. |
| Rate Card Entry: Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Base Rate Field | Predefined constant | The field name refers to the rate column of the selected base rate. |
| Quantity | OverageQuantity | Specify the quantity of the line items used in the transaction. |
| Negotiated Rate Field | Predefined Constant | The field name refers to the negotiated rate column of the selected base rate. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Base Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |