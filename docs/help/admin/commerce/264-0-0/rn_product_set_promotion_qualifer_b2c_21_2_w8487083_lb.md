---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e53a2fca589e1aac1920a35c3d97a88096280e5b5a17e461d6562db96c29e42c
title: Add Product Sets as Qualifying or Discounting Conditions for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_product_set_promotion_qualifer_b2c_21_2_w8487083_lb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_product_set_promotion_qualifer_b2c_21_2_w8487083_lb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fab40231972a56e9f801a4ccad2c579dfc3dbf3130b1332de652c80c2bdd951
description: You can add product sets as qualifying or discounting conditions to all promotion rules, except for the Choice of Bonus Product rule. When you add Product Set ID as a qualifying or discounting condition, any product belonging to that set can trigger the promotion and receive a discount from the promotion, or both. The only exception is that a Choice of Bonus Product rule promotion can’t use a product set to define the bonus products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Product Sets as Qualifying or Discounting Conditions for Promotions

You can add product sets as qualifying or discounting conditions to all promotion rules, except for the Choice of Bonus Product rule. When you add Product Set ID as a qualifying or discounting condition, any product belonging to that set can trigger the promotion and receive a discount from the promotion, or both. The only exception is that a Choice of Bonus Product rule promotion can’t use a product set to define the bonus products.

How: To add product set to a promotion, click **Edit** in the Qualifying Products & Discounted Products field of a promotion. The product set is located under the ID qualifier. This new condition is also supported through the import & export framework.