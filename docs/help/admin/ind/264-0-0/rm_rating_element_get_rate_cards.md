---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ecde877a214669b9e050906685b9fcbfd8539332e5018c29ecc1f85040a9b3c
title: Get Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rating_element_get_rate_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rating_element_get_rate_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c27427a66905b4697af54c4be5fe64bf24c50c79c195c23a2c2300ce6759dc0
description: Use the Get Rate Cards element to fetch the rate cards that you need for your rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Get Rate Cards

Use the Get Rate Cards element to fetch the rate cards that you need for your rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Note: Use the existing Pricebook Rate Card Entries lookup table to create a new lookup table for the Get Rate Cards element. Use the get rate card element to fetch the rate card and map the variables to the relevant context tags.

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

- **[Add Get Rate Cards Element](https://help.salesforce.com/s/articleView?id=ind.rm_add_rating_get_rate_cards.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Get Rate Cards element to your rating procedure.