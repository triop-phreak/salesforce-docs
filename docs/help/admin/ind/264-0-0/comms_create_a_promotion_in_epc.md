---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef980cf339ea6c0bc92ff1988d1f8e1df4ff6cd04e2a3af1333fe71d121892e8
title: Create a Promotion in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_promotion_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_promotion_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5310f9aeaa716b55de286e87af219c4ff61d43a0c359a307adb3fc9aa3d3d20b
description: To create a promotion, you define basic settings and add products to the promotion. You can change the pricing of products, and add context rules to the promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Promotion in EPC

To create a promotion, you define basic settings and add products to the promotion. You can change the pricing of products, and add context rules to the promotion.

1. Complete basic settings about the promotion, including its name, unique code, and the price list the promotion uses. See [Basic Promotion Settings](https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_promotion_settings_in_the_product_console.htm&release=264.0.0&type=5 "When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.").
2. Add one or more products to the promotion and make the appropriate edits. See [Adding a Product to a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_product_to_a_promotion_in_the_pricing_designer.htm&type=5&language=en_US).
3. Change the pricing of any product of the promotion. See [Changing the Price of a Product in a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_product_price_changes_in_a_promotion.htm&release=264.0.0&type=5 "When you create a promotion, you can change the price of a child product with an adjustment or an override.") .
4. Add any context rules to apply to the promotion. See [Qualification Rules for Promotions](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_promotions.htm&release=264.0.0&type=5 "You can also use qualification context rules to control displaying promotions. The qualification rule evaluates the account's eligibility for the promotion based on the defined rule conditions, just like a product, and the promotions is displayed on the Qualified or Disqualified tabs in the Promotion list in Industries Cart.").

- **[Promotions Capabilities in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_promotions_capabilities_in_epc.htm&release=264.0.0&type=5)**  
    Promotions offers a variety of capabilities. You can configure the cart so that agents or customers can add a promotion list to the cart. You can create more than one promotion to apply to a product or product bundle. You can apply promotions to new or existing line items in the cart. You can use follow-on promotions, apply penalty fees, and define service continuation after a promotion expires.
- **[Promotion Design Considerations](https://help.salesforce.com/s/articleView?id=ind.comms_promotion_design_considerations.htm&release=264.0.0&type=5)**  
    When designing a promotion, consider its description, pricing, length of subscription, time frames for child product pricing, and the end of the subscription.
- **[Configuration of Products in Promotions](https://help.salesforce.com/s/articleView?id=ind.comms_configuration_of_products_in_promotions.htm&release=264.0.0&type=5)**  
    When you create a promotion, you must add and configure at least one product to it. You also need to set the product quantities, a time plan, product hierarchy, and context rules.
- **[Define Basic Promotion Settings in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_promotion_settings_in_the_product_console.htm&release=264.0.0&type=5)**  
    When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.
- **[Add a Product to a Promotion in the Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_product_to_a_promotion_in_the_pricing_designer.htm&release=264.0.0&type=5)**  
    When you add one or more products to a promotion, you determine what actions occur when the promotion is added to the cart, and then edit the minimum, default, and maximum quantity of the product(s) where applicable. The same promotion applies to all versions of the same product.
- **[Product Price Changes in a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_product_price_changes_in_a_promotion.htm&release=264.0.0&type=5)**  
    When you create a promotion, you can change the price of a child product with an adjustment or an override.
- **[Adjust or Override a Product's Price in a Promotion in the Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_adjust_or_override_a_product_s_price_in_a_promotion_in_the_pricing_designer.htm&release=264.0.0&type=5)**  
    You can select a product in the structure and add a pricing adjustment or override to it. Pricing adjustments or overrides to a product in a promotion are defined within the context of the bundle for the parent product.
- **[Activate a Follow-on Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_activate_a_follow_on_promotion.htm&release=264.0.0&type=5)**  
    A follow-on promotion is a promotion that is active after a previous promotion's commitment duration ends. To indicate within a promotion the next promotion to begin after the initial promotion ends, in the Follow-on Promotion field, search for and find the promotion that follows.
- **[Multiple Promotions for a Single Product Bundle](https://help.salesforce.com/s/articleView?id=ind.comms_multiple_promotions_for_a_single_product_bundle.htm&release=264.0.0&type=5)**  
    You can create more than one promotion to apply to products in a product bundle. For example, one promotion discounts products 1 and 2 of the product bundle. A different promotion discounts product 3. For promotional pricing to apply to products of product bundles that you have already placed in the cart, the Update Scope setting must be set to Update Item and Child Items.