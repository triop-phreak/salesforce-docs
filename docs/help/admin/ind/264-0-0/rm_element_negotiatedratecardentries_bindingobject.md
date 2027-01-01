---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba863508f5fd7f65b85ea518ba821052fc51a477b69f45d1f649202df88062eb
title: Negotiated Rate Card Entries for Binding Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiatedratecardentries_bindingobject.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiatedratecardentries_bindingobject.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5656d5662b5a811d50b900daf38ac8af5947e62c3dba57d722702b822d6d0c68
description: Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Binding Object Rate Card Entry ID.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Rate Card Entries for Binding Object

Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Binding Object Rate Card Entry ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Negotiated Rate Card Entries Variables

Map the variables in the Binding Object Rate Card Entry 2 lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object ID | BindingObject\_\_std | The ID of the binding object record that's related to the sellable product that the usage resource is associated with. |
| Usage Resource ID | UsageResource | The ID of the usage resource that's negotiated. |
| Unit of Measure ID | NetUnitRateUom | The ID of the standard unit of measure related to the rate card. |
| EffectiveFrom | RatingDecisionDateTime | The start date of the transaction. |
| EffectiveTo | RatingDecisionDateTime | The end date of the transaction. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Order | Create a custom tag | Determines the applicable binding object rate when multiple rates are defined for an Anchor target within an effective period. |
| Binding Object Rate Card Entry ID | Create a custom tag | The ID of the Binding Object Rate Card Entry. |
| Rate Card Entry ID | Create a custom tag | The Rate Card Entry ID associated with the Binding Object ID. |
| Rate Card Type | Create a custom tag | Specify if the rate card type is Attribute, Base, or Tier. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Tier Rate Card Entry ID | TierRateCardEntry | The ID of the Rate Card Entry of type Tier. |
| Base Rate Card Entry ID | BaseRateCardEntry | The ID of the Rate Card Entry of type Base. |
|   |   |   |
| Binding Object Base Rate Card Entry | BindingObjectBaseRateCardEntry\_\_std | The ID of the Binding Object Rate Card Entry of type Base. |
| Binding Object Tier Rate Card Entry | BindingObjectTierRateCardEntry\_\_std | The ID of the Binding Object Rate Card Entry of type Tier. |