---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2f6f4fe30437b7f5cea1de277a72dced072ad2c62c51657885726994a1abea1
title: Get Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_get_rate_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_get_rate_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f109fbfe100f58cc5738936344932496dd218bd817af501970524a568130038
description: Select the Pricebook Rate Card Entries lookup table to fetch the rate card and map the variables to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Get Rate Cards

Select the Pricebook Rate Card Entries lookup table to fetch the rate card and map the variables to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Type | RCType | The type of rate card, such as attribute or tier. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Price Book | PricebookId | The ID of the pricebook. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card ID | RateCardId | The ID of the rate card. |