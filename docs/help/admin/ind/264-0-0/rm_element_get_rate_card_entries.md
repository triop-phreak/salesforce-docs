---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6702965a986bbaee4ae2e23c79e2fc0d2bb213c41d5839b3619ab7be5a2b65c8
title: Get Rate Card Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_get_rate_card_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_get_rate_card_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab73573d1be45f64616e97f13727448a24faf3f650ebb997646e2438f5e39fde
description: Select the Rate Card Entry Resolution Entries 2 lookup table to fetch the rate card entries related to the rate card fetched by using the Get Rate Card element. Then, map the variables to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Get Rate Card Entries

Select the Rate Card Entry Resolution Entries 2 lookup table to fetch the rate card entries related to the rate card fetched by using the Get Rate Card element. Then, map the variables to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Effective From | FilterEffectiveFrom | The date when the rate card entry becomes active. |
| Effective To | FilterEffectiveFrom | The date when the rate card entry becomes active. |
| Usage Resource | FilterUsageResource | The ID of the usage resource related to the rate card entry. |
| Product | FilterProduct | The ID of the sellable product. |
| Product Selling Model | FilterProductSellingModel\_\_std | The method used to sell a product. |
| Rate Unit Of Measure | FilterRateUoM | The unit of measure of the rate defined for the usage resource. |
| Status | Predefined Constant | Specify whether the rate card entry is draft, active, or inactive. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Default Unit Of Measure | DefaultUnitOfMeasure | The default unit of measure applicable to the usage resource. |
| Rate Card Entry ID | RateCardEntryId | The ID of the rate card entry. |
| Rate | Rate | The rate defined for the rate card. |
| Rate Card Type | RCType | The type of rate card, such as attribute or tier. |
| Rate Unit Of Measure Name | RateUnitOfMeasureName | The unit of measure applicable for the rate defined in the rate card. |
| Usage Product | UsageProduct | The ID of the usage product that the rates are defined for. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card ID | RateCardId | The ID of the rate card. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Entry ID | RateCardEntryId | The ID of the rate card entry. |