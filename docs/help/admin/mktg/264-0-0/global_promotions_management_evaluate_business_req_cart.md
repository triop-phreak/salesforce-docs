---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a529d02cf10e5d937a2f9780013f828adb76b838800bd08be2cfdf094ed78439
title: Cart Level Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_evaluate_business_req_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4485ba0ad4a578e17a2dfc2ab5ef02ce89e1297aeb3a475f188aa979086bd25
description: Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cart promotions.
products:
  - Marketing
release: "264"
---
# Cart Level Promotions

Understand how the chosen evaluation method determines the final discount when a cart is eligible for multiple cart promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

Learn how the three evaluation methods for cart-level promotions affect a cart's price. The same cart is used for each example to compare how the outcome changes based on the method selected.

Eligible promotions for the customer's cart in priority order:

- Priority 1 (P1): 5% off total order over $2,200.
- Priority 2 (P2): Flat $100 off total order over $1,500.
- Priority 3 (P3): 10% off total order over $2,000.

Customer's Cart:

  
| Item | Quantity | Price |
| --- | --- | --- |
| Steel Beams | 50 | $1500 |
| Industrial Fasteners | 10,000 | $800 |
| Original Total |   | $2300 |

## Evaluation Method: Stacked

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $2300 |
| Discount (5% off) | P1 | \-$115 |
| Discount ($100 off) | P2 | \-$100 |
| Discount (10% off) | P3 | \-$230 |
| Final Total |   | $1,855 |

## Evaluation Method: First Eligible Promotion

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $2300 |
| Discount (5% off) | P2 | \-$115 |
| Final Total |   | $2185 |

## Evaluation Method: Highest Discount

- P1 Discount (5% off): $115
- P2 Discount ($100): $100
- P3 Discount (10% off): $230

The best discount is P3 ($230).

  
| Description | Applied Promotion | Amount |
| --- | --- | --- |
| Original Cart Total |   | $2300 |
| Discount (10% off) | P3 | \-$230 |
| Final Total |   | $2070 |