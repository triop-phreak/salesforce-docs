---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3cb3af752322f0b9c597792300fab443cc27673a10efe632dac14d28d02c4a0
title: Line Level Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_evaluate_business_req_line.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_evaluate_business_req_line.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d06967af17ee9bde348ea85dfa83d8aa27788974f94b81e4b5d14489b3343532
description: Understand how the chosen evaluation method determines the final discount when the cart is eligible for multiple line-level promotions.
products:
  - Marketing
release: "264"
---
# Line Level Promotions

Understand how the chosen evaluation method determines the final discount when the cart is eligible for multiple line-level promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

Learn how the three evaluation methods for line-level promotions affect the cart's final price. The same shopping cart is used for each example to compare how the outcome changes based on the method selected.

Eligible promotions for the customer's cart in priority order:

- Priority 1: 10% off any product.
- Priority 2: 15% off any 'Pro' category product.
- Priority 3: $50 off any item over $500.
- Priority 4: 20% off any 'Gaming' category product.

Customer Cart:

   
| Item | Category | Quantity | Price |
| --- | --- | --- | --- |
| Mouse | Gaming, Pro | 1 | $120.00 |
| Keyboard | Standard | 1 | $80.00 |
| Laptop | Pro | 1 | $1,500.00 |
| Monitor | Gaming | 1 | $600.00 |
| Original Total |   |   | $2,300.00 |

## Evaluation Method: Stacked

This method applies all promotions that a product is eligible for.

    
| Item | Original Price | Applied Promotions | Total Discount | Final Price |
| --- | --- | --- | --- | --- |
| Mouse | $120.00 | P1, P2, P4 | $54.00 | $66.00 |
| Keyboard | $80.00 | P1 | $8.00 | $72.00 |
| Laptop | $1,500.00 | P1, P2, P3 | $425.00 | $1,075.00 |
| Monitor | $600.00 | P1, P3, P4 | $230.00 | $370.00 |
| Total | $2,300.00 |   | $717.00 | $1,583.00 |

## Evaluation Method: First Eligible Promotion

This method applies the first promotion from the priority list that a product qualifies for.

    
| Item | Original Price | Applied Promotion | Discount | Final Price |
| --- | --- | --- | --- | --- |
| Mouse | $120.00 | P1 (10% off) | $12.00 | $108.00 |
| Keyboard | $80.00 | P1 (10% off) | $8.00 | $72.00 |
| Laptop | $1,500.00 | P1 (10% off) | $150.00 | $1,350.00 |
| Monitor | $600.00 | P1 (10% off) | $60.00 | $540.00 |
| Total | $2,300.00 |   | $230.00 | $2,070.00 |

## Evaluation Method: Highest Discount

This method applies the promotion that offers the best discount for each product.

    
| Item | Original Price | Applied Promotion | Discount | Final Price |
| --- | --- | --- | --- | --- |
| Mouse | $120.00 | P4 (20% off) | $24.00 | $96.00 |
| Keyboard | $80.00 | P1 (10% off) | $8.00 | $72.00 |
| Laptop | $1,500.00 | P2 (15% off) | $225.00 | $1,275.00 |
| Monitor | $600.00 | P4 (20% off) | $120.00 | $480.00 |
| Total | $2,300.00 |   | $377.00 | $1,923.00 |