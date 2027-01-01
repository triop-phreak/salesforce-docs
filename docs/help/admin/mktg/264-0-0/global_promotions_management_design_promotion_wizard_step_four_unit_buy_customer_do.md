---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c753e9f7bba0e1842e24e055ce45e537e4e3a742324c693f774db4ead581af55
title: What Customers Do Section in the Buy X, Get Unit Price Discount on Y + Rewards Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_unit_buy_customer_do.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_buy_customer_do.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16426b0f6958b800c9f0165020e1f703b7fb2bdb4655eb2a9f79a52eed51109d
description: Select the products or product categories that are eligible for the rule.
products:
  - Marketing
release: "264"
---
# What Customers Do Section in the Buy X, Get Unit Price Discount on Y + Rewards Promotion Template

Select the products or product categories that are eligible for the rule.

## Customers Must Reach a Personalized Target

If you're configuring promotions by using personalized promotion templates, then, in the What Customers Do section, select the customer's personalized target, as the value for a qualification criterion instead of a fixed quantity or amount. Each customer qualifies when they buy the quantity that matches their own target, such as their Easy, Moderate, or Hard Target.

![What Customers Do section with Easy Target selected as the qualification criterion's value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_personalised_buyX.png)

## Customers Must Add Products from Eligible Categories to Their Cart

Here are a few sample business scenarios that you can configure when you want customers to add products from eligible categories to their cart:

- Customers are eligible without any qualification criteria.
    
    ![No qualification criteria](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_no_qualification_criteria.png)
- Customers are eligible when they buy two units from a category.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_one_update.png)
- Customers are eligible when they buy four units from any of three categories.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_two_update.png)
- Customers are eligible when they buy three products from one category and two products from two other categories![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_three_update.png)
- Customers are eligible when they purchase products worth US$20 from one category.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_four_update.png)
- Customers are eligible when they purchase products worth US $15 from one category and purchase products worth $10 from another category.
    
    ![Example 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_five_update.png)
- Customers are eligible when they purchase products worth $10 from any of two categories and purchase products worth US $15 from a third category.
    
    ![Example 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_six_update.png)
- Customers are eligible when they purchase five products from any of the promotion’s eligible categories.
    
    ![Example 7](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_seven_update.png)
- Customers are eligible when they purchase products worth $30 from any of the promotion’s eligible categories except two products.
    
    ![Example 8](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_eight_update.png)
- Customers are eligible when they purchase products worth $30 from any two categories and two units from any three categories.
    
    ![Example 9](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_nine_update.png)
- Customers are eligible when they purchase products worth $10 from any categories except one.
    
    ![Example 10](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_category_ten_update.png)

## Customers Must Add Eligible Products to Their Cart

Here are a few sample business scenarios that you can configure when you want customers to add eligible products to their cart:

- Customers are eligible without any qualification criteria.
    
    ![No qualification criteria](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_no_qualification_criteria.png)
- Customers are eligible when they buy two units of a product.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_one_update.png)
- Customers are eligible when they buy four units of any three products.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_two_update.png)
- Customers are eligible when they buy two units of any three products and one unit of another product![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_three_update.png)
- Customers are eligible when they purchase a product whose combined line item value is US$25.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_four_update.png)
- Customers are eligible when they purchase any two products whose combined line item value is US$20 and 2 units of another.
    
    ![Example 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_five_update.png)
- Customers are eligible when they purchase products worth $30 from any of the promotion’s eligible products.
    
    ![Example 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_six_update.png)
- Customers are eligible when they purchase six products from any products except three.
    
    ![Example 7](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_buy_product_seven_update.png)

If you don’t find the categories or products that you want to select, click the product and category count to add the products or categories to the promotion’s eligible products and categories list. You can select up to 20 products or categories in each rule and add up to five criteria rows.