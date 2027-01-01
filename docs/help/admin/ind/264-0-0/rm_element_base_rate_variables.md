---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 443e19423a0f4a46082c69c3ca6b82c73a6e1c8bee8ed950876587d972db469e
title: Base Rate Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_base_rate_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b9f62155f77aca42e5e5cc26b2da22e1acf21158c0da4494981970b915a5799
description: To monitor rates, use the RateManagementContext context definition and associate the Base Rate element with the Rate Card Entries lookup table.
products:
  - Revenue Cloud
release: "264"
---
# Base Rate Variables

To monitor rates, use the RateManagementContext context definition and associate the Base Rate element with the Rate Card Entries lookup table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Map the variables in the lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card | BaseRateCard | The ID of the rate card of type base. |
| Usage Resource | UsageResource | The ID of the usage resource. |
| Product | SellableProduct | The ID of the sellable product related to the usage resource. |
| Rate Unit Of Measure | NetUnitRateUom | The standard unit of measure related to the rate card. |
| Product Selling Model | ProductSellingModel | The method used to sell a product. |
| Effective From | RatingDecisionDateTime | The start date of the transaction. |
| Effective To | RatingDecisionDateTime | The end date of the transaction. |
| Status | Predefined Constant | Specify whether the rate card entry is draft, active, or inactive. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate | Create a custom tag | Enter the base rate applicable to the usage resource. |
| Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Quantity | OverageQuantity | Specify the quantity of the line items used in the transaction. |
| Base Rate Field | Predefined constant | The field name refers to the rate column of the selected base rate. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Base Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |

![Base Rate element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_base_rate.jpg)