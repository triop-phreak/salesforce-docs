---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1d3af821eab7b69120e78dbec5ef02e78bd02630aa9613e67b7d203b7fbbe68
title: What Customers Get Section in the Spend X, Get Unit Price Discount on Y + Rewards Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_unit_spend_customer_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_unit_spend_customer_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4271ef25f87af64268b0e86d21a5f6353b745f33512f1fa3b99148a20fdc0251
description: Offer customers a discount on the unit price of a product or products from a specific category. You can also offer other rewards such as vouchers, badges, games, and points. You can offer vouchers and games to all the customers.
products:
  - Marketing
release: "264"
---
# What Customers Get Section in the Spend X, Get Unit Price Discount on Y + Rewards Promotion Template

Offer customers a discount on the unit price of a product or products from a specific category. You can also offer other rewards such as vouchers, badges, games, and points. You can offer vouchers and games to all the customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note You can offer points and badges to only the members of the promotion’s loyalty program. This is available only when Loyalty Management is available in your org.

## Apply the Reward to All Eligible Products or Categories

In orgs where Promotion Evaluation and Execution is turned off, you can select **All eligible products or categories** to apply the reward to every eligible product or category instead of choosing them individually. This option is available when you select **No spend range** in the What Customers Do section.

## Customers Get a Discount on Unit Prices

Here are a few sample business scenarios of the ways that you can offer customers discounts on unit prices of items in their cart:

- Customers get 5% off on the unit price of products from a specific category.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_one.png)
- Customers get US$10 off on the unit price of products from a specific category.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_two.png)
- Customers get a product from a specific category for US$25.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_three.png)
- Customers get 10% off on the unit price of a product.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_six.png)
- Customers get US$15 off on the unit price of a product.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_seven.png)
- Customers get a specific product for a unit price of US$5.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_reward_unit_eight.png)

## Customers Get Vouchers

Here's a sample business scenario showing how you can offer vouchers to customers:

- Customers get a voucher that offers a 10% discount.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_voucher_one.png)

## Customers Get Games

Here's a sample business scenario showing how you can offer games to customers:

- Customers get a game that offers them a chance to spin a wheel and get up to 25% off.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_game_one.png)

You can select only the games that are active and that require to be assigned to customers.

## Loyalty Program Members Get Fixed Number of Points

If your org has Loyalty Management, you can award points to loyalty program members. Depending on your business requirements, you can offer points to all members or restrict them to specific tiers. If necessary, you can also specify an expiration date for the points.

## Loyalty Program Members Get Points Based on a Multiplier

If your org has Loyalty Management, you can award points to loyalty program members based on a multiplier applied to a Transaction Journal field. For example, you can provide points that are 10 times the amount spent.