---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f95340c6e5b2aea39d55c4f0466efcadb89126c407de99bc641581dcd1c287c
title: Buy X, Get Unit Price Discount on Y + Rewards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_unit_buy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_buy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 884fa8cfd6ffe8811546a4754721509fded6c17e06532633926f7f51aba07242
description: Use the Buy X, Get Unit Price Discount on Y + Rewards promotion template to offer customers a discount on the unit price of a specific product or products from a specific category.
products:
  - Marketing
release: "264"
---
# Buy X, Get Unit Price Discount on Y + Rewards

Use the Buy X, Get Unit Price Discount on Y + Rewards promotion template to offer customers a discount on the unit price of a specific product or products from a specific category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

## Provide Unit Quantity Discounts and Buy-One-Get-One Promotions

Use the Buy X, Get Unit Price Discount on Y + Rewards template to design promotion rules that provide customers free or discounted products based on the number of units purchased. You can use this template only after you turn on Promotion Evaluation and Execution in your org.

Here are a few ways that you can offer customers free products or discount on a specified number of units.

- Customers get 2 free units of a product with every purchase of 2 units of that product.

![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_one.png)

- Customers get 2 free units of a product with every purchase of 2 units of another product.

![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_two.png)

- Customers get 2 free units from a category with every purchase of 2 units from that category.

![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_three.png)

- Customers get 1 free unit from a category with every purchase of 2 units of one product and with every purchase of 1 unit from another category.

![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_four.png)

- Customers get 5% off on the unit price of 2 units from a specific category with every purchase of 2 units from any eligible category.

![Example 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_five.png)

- Customers get $20 off on the unit price of 2 units of a product with every purchase of 2 units of any eligible product.

![Example 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_six.png)

- Customers are eligible for $30 off on 2 units from a category with every purchase of 2 units from any eligible category except one category.

![Example 7](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_bogo_seven.png)

## Buy X, Get Unit Price Discount on Y + Rewards Template Without Promotion Evaluation and Execution

In orgs where Promotion Evaluation and Execution is turned off, use the Buy X, Get Unit Price Discount on Y + Rewards template. Design promotion rules with this template to cover all eligible products or categories.

Here are a few ways that you can offer discounts on all eligible products or categories:

- Customers get $20 off all eligible categories or products with an $80 purchase from any eligible category.

![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_non_eval_one.png)

- Customers get 10% off all eligible categories or products when they purchase 2 units of eligible products.

![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_non_eval_two.png)

- Customers get all eligible products or categories for $80 with a $200 purchase from any eligible category.

![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_non_eval_three.png)

- **[What Customers Do Section in the Buy X, Get Unit Price Discount on Y + Rewards Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_buy_customer_do.htm&release=264.0.0&type=5)**  
    Select the products or product categories that are eligible for the rule.
- **[What Customers Get Section in the Buy X, Get Unit Price Discount on Y + Rewards Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_buy_customer_get.htm&release=264.0.0&type=5)**  
    Offer customers a discount on the unit price of a product or products from a specific category. You can also offer other rewards such as vouchers, badges, games, and points. You can offer vouchers and games to all the customers.