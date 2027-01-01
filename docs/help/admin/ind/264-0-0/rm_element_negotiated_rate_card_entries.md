---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b399edf55d6908b1b16bc6b39fa3ef46af5137479591b06885de3faa39ce2e5
title: Negotiated Rate Card Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiated_rate_card_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_rate_card_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9086c5e397d40d86b33dbfae5c2267f0d5b4c90330142c0d9027796d8479a960
description: Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Asset ID.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Rate Card Entries

Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Asset ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Negotiated Rate Card Entries Variables

Map the variables in the Asset Rate Card Entry 2 lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Formula | Asset | The ID of the asset record that's related to the sellable product that the usage resource is associated with. |
| Usage Resource ID | UsageResource | The ID of the usage resource that's negotiated. |
| Unit of Measure ID | NetUnitRateUom | The ID of the standard unit of measure related to the rate card. |
| Start Date | RatingDecisionDateTime | The start date of the transaction. |
| End Date | RatingDecisionDateTime | The end date of the transaction. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Order | Create a custom tag | The order that determines the applicable binding object rate when multiple rates are defined for an Anchor target within an effective period. |
| Asset Rate Card Entry ID | Create a custom tag | The Asset Rate Card Entry ID associated with the Asset ID. |
| Rate Card Entry ID | Create a custom tag | The Rate Card Entry ID associated with the Asset ID. |
| Rate Card Entry: Rate Card Type | Create a custom tag | Specify if the rate card type is Attribute, Base, or Tier. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Tier Rate Card Entry ID | TierRateCardEntry | The ID of the Rate Card Entry of type Tier. |
| Base Rate Card Entry ID | BaseRateCardEntry | The ID of the Rate Card Entry of type Tier. |
| Binding Object Base Rate Card Entry | BindingObjectBaseRateCardEntry\_\_std | The Binding Object Rate Card Entry of type Base. |
| Binding Object Tier Rate Card Entry | BindingObjectTierRateCardEntry\_\_std | The Binding Object Rate Card Entry of type Tier. |

- **[Add the Negotiated Rate Card Entries Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_negotiated_rate_card_entries_element.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Negotiated Rate Card Entries element to your rating procedure.