---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f07d4d88a9c90d4bed3c352f61cf8703981bc0f21b1a43094ad755ecb5606119
title: What Customers Get Section in the Decision Table-Based Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion_customers_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_decision_table_based_promotion_customers_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a49b3b461e3563b61ee0837774a022068db3bf4f6c15a643fa8029cbf184b0
description: Offer customers a discount on their cart or on the unit price of a product with the Decision Table-Based Promotion template. The discount value for each promotion rule comes from the output column of the decision table that you select.
products:
  - Marketing
release: "264"
---
# What Customers Get Section in the Decision Table-Based Promotion Template

Offer customers a discount on their cart or on the unit price of a product with the Decision Table-Based Promotion template. The discount value for each promotion rule comes from the output column of the decision table that you select.

An insurance company offers a discount based on a customer's exact premium amount and the date that they sign up. Instead of creating a separate rule for every combination, the company defines the combinations as rows in a decision table and maps the output column to a reward. Depending on the Reward Type and Discount Type that you select when you configure the promotion, the same decision table can offer customers a percentage off or a flat amount off their cart, or off the unit price of a product.

## Customers Get a Discount on Their Cart

When a customer's premium is US$1,000 and they sign up between January 1 and March 31, they get a 10% discount on their cart.

![Decision Table based percentage off discount on cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_dt_cart_percentage.png)

The same decision table can also drive an Amount Off reward instead of a Percentage Off reward. When a customer's premium is $1000 and they sign up between January 1st and March 31st, they get $150 off on their cart.

![Decision Table based amount off discount on cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_dt_cart_amount.png)

## Customers Get a Discount on Unit Prices

The same decision table that offers a discount on a customer's cart can also offer a discount on the unit price of a product. Select Discount on Unit Price as the reward type, and map the same decision table and output column to the discount value.

When a customer's premium is US$500 and they sign up between April 1 and June 30, they get a 3% discount on the unit price of their policy.

![Decision Table based percentage off discount on unit price](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_dt_unit_price_percentage.png)

When a customer's premium is US500 and they sign up between April 1 and June 30, they get US50 off on the unit price of their policy.

![Decision Table based amount off discount on unit price](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_dt_unit_price_amount.png)