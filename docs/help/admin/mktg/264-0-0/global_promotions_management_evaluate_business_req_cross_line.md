---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c055b0f01430b6a9b7abc9f1b3728763286617fe5b2a74e305592a7b175c945a
title: Cross-Line Level Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_evaluate_business_req_cross_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_cross_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 999c5392535f58b5380cc92d1597cad693b15aebbcc94cecebad89b7d4219dc8
description: Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cross-line promotions.
products:
  - Marketing
release: "264"
---
# Cross-Line Level Promotions

Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cross-line promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

Learn how the three evaluation methods for cross-line promotions affect the cart's final price. The same cart is used for each example to compare how the outcome changes based on the method selected.

Eligible promotions for the customer's cart in priority order:

- Priority 1 (P1): Buy 2 or more T-shirts, get 1 pair of shorts free.
- Priority 2 (P2): Buy any jacket, get 50% off any pair of jeans.
- Priority 3 (P3): Buy 3 or more T-shirts, get a free cap.

Customer Cart:

   
| Item | Category | Quantity | Price |
| --- | --- | --- | --- |
| T-shirt | Topwear | 3 | $75 ($25 each) |
| Shorts | Bottomwear | 1 | $40 |
| Jacket | Outerwear | 1 | $100 |
| Jeans | Bottomwear | 1 | $75 |
| Cap | Accessory | 1 | $15 |
| Original Total |   |   | $305 |

## Evaluation Method: Stacked

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $305 |
| Discount (Free Shorts) | P1 | $40 |
| Discount (50% off Jeans) | P2 | $37.5 |
| Discount (Free Cap) | P3 | $15 |
| Final Total |   | $212.5 |

## Evaluation Method: First Eligible Promotion

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $305 |
| Discount (Shorts become free) | P1 | $40 |
| Final Total |   | $265 |

## Evaluation Method: Highest Discount

- P1 Discount (Free Shorts): $40
- P2 Discount (50% off Jeans): $37.5
- P3 Discount (Free Cap): $15

The best discount is P1 ($40).

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $305 |
| Discount (Shorts become free) | P1 | $40 |
| Final Total |   | $265 |