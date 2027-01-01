---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e85ffe01299c4ce68b67d4f006bdb3d250f1ce801e0fb67cff2ed2fbf3a79e69
title: Rule Configuration with Pricing Promotion Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12f2f129ebd11eec585784a50499ba98c75e63c15460c4de72447baed73a176e
description: Learn about the configuration options to create promotion rules by using each pricing promotion template.
products:
  - Marketing
release: "264"
---
# Rule Configuration with Pricing Promotion Templates

Learn about the configuration options to create promotion rules by using each pricing promotion template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

For each rule that you create, specify:

- Priority Number—If multiple rules in a promotion are eligible for a customer’s cart, the priority number helps to decide the order to display the eligible rules to the customer.
- Rule Name—If multiple rules in a promotion are eligible for a customer’s cart, the rule name helps the customer uniquely identify each rule.

Each pricing promotion template consists of two sections:

- What Customers Do—Select the items that must be in the cart for customers to be eligible for the promotion rule.
- What Customers Get—Select how to reward the customers that are eligible for the promotion rule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note When configuring promotions, use whole numbers for percentage-based discounts. Decimal values are supported only for amount-based discounts.

While creating promotions using the personalized promotions templates, select a **Personalized Value** for a rule's qualification criteria instead of a fixed, static value in the What Customers Do section. An admin must turn on this capability before you can use it. See [Turn On Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US).

- **[Buy X, Get Discount + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_cart_buy.htm&release=264.0.0&type=5)**  
    Use the Buy X, Get Discount + Rewards promotion template to offer customers a discount on their cart and other rewards when they purchase specific products.
- **[Spend X, Get Discount + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_cart_spend.htm&release=264.0.0&type=5)**  
    Use the Spend X, Get Discount + Rewards promotion template to offer customers a discount on their cart and other rewards when their shopping cart is worth a specific value.
- **[Buy X, Get Discount on Y + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_line_buy.htm&release=264.0.0&type=5)**  
    Use the Buy X, Get Discount on Y + Rewards promotion template to offer customers a discount on cart lines that include specific products or products from specific categories. You can offer other rewards to customers when they purchase specific products or products from specific categories. You can offer the discount on the price of each line item or the combined price of the line. You can also use the Buy X, Get Discount on Y + Rewards template to offer customers a product for free.
- **[Spend X, Get Discount on Y + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_line_spend.htm&release=264.0.0&type=5)**  
    Use the Spend X, Get Discount + Rewards promotion template to offer customers a discount and other rewards on cart lines when their shopping cart is worth a specific value. You can configure specific rewards for individual products or categories within the cart rather than the cart as a whole. You can also use this template to offer customers a product for free when the spend threshold is met.
- **[Buy X, Get Unit Price Discount on Y + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_buy.htm&release=264.0.0&type=5)**  
    Use the Buy X, Get Unit Price Discount on Y + Rewards promotion template to offer customers a discount on the unit price of a specific product or products from a specific category.
- **[Spend X, Get Unit Price Discount on Y + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_spend.htm&release=264.0.0&type=5)**  
    Use the Spend X, Get Unit Price Discount on Y + Rewards promotion template to offer customers a discount on the unit price of a specific product or products from a specific category when their shopping cart is worth a specific value.
- **[Buy X, Get Discounted Combo + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_combo_buy.htm&release=264.0.0&type=5)**  
    Use the Buy X, Get Discounted Combo + Rewards promotion template to offer customers a discounted combo of specific products or products from specific categories. You can also offer other rewards to customers when they purchase specific products or products from specific categories. This template is available only when Promotion Evaluation and Execution is turned off.
- **[Spend X, Get Discounted Combo + Rewards](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_combo_spend.htm&release=264.0.0&type=5)**  
    Use the Spend X, Get Discounted Combo + Rewards promotion template to offer customers a discounted combo of specific products or products from specific categories. You can also offer customers other rewards when their shopping cart is worth a specific value.
- **[Decision Table-Based Promotion](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion.htm&release=264.0.0&type=5)**  
    When customers fulfill conditions specified in the decision table, they get the corresponding rewards.
- **[Build Your Own Promotion](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_build_own_promotion.htm&release=264.0.0&type=5)**  
    Use the Build Your Own Promotion template to design rules with nuanced eligibility criteria. Add multiple eligibility criteria, with each criterion consisting of a set of conditions. Decide the logic for each criterion and further tailor your promotion by adding product attribute–based criteria and an aggregate condition.
- **[Pricing Promotion Template Limits](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_pricing_limits.htm&release=264.0.0&type=5)**  
    Review the limits that you come across when using pricing promotion templates for creating the rules of your promotions.