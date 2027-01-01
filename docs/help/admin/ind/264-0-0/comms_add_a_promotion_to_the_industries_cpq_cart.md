---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9139f039a210da4646657e3aca944b8594de2743557a08b450cfd03ad460793
title: Add a Promotion to the Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_a_promotion_to_the_industries_cpq_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_a_promotion_to_the_industries_cpq_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 210fca51ffd9525bab750a6323c1a8d5af7ea42c61d295c0c7396725af8153d1
description: To add a promotion to the cart, go to the Promotions tab in the cart and click Add to Cart. For any price changed due to the promotion, the cart displays the beginning price with a line through it and the changed price appears below it.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add a Promotion to the Industries CPQ Cart

To add a promotion to the cart, go to the Promotions tab in the cart and click **Add to Cart**. For any price changed due to the promotion, the cart displays the beginning price with a line through it and the changed price appears below it.

![cart displays the beginning price with a line through it and the changed price appears below it](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/promochangeincart.png)

If the products contained in the promotion aren’t already in the cart, all the products in the promotion are added to the cart according to the reference dates.

When versioning is used, a promotion adds the valid product version if it's released and if its versioning dates include the reference date for the cart. For orders, the reference date is the Order Requested Date, if available, or the Order Start Date. For quotes and opportunities, the creation date is the reference date. See [Versioning Reference Dates](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_reference_dates.htm&release=264.0.0&type=5 "For versioned products, reference dates determine which product version to use and affect the product structures. The reference dates and their use vary by object and business process. The availability of products is not based solely on the Versioning Start and End dates."). If multiple versions of a product are in the cart, the promotion applies to all of these versions.

If the products contained in the promotion are already in the cart, the prices of products in the cart are updated with the promotional pricing. If the promotion contains a product bundle, the promotional changes to products appear in either of the following ways:

- Only the price of the product bundle shows a promotional price. This occurs when the promotional setting of **Update Scope** is Update Item Only.
- The price of the product bundle and its children show the promotional prices. This occurs when the promotional setting of **Update Scope** is Update Item and Child Items.

Avoid Colons in Custom Validation Messages - In the CPQ validation message framework, the colon character (:) is a reserved delimiter used to separate the product hierarchy path from the display message.The framework parses messages in this format:{ProductHierarchyPath}:{DisplayMessage}

This structure applies to both cardinality and soft-error messages. The parser relies on the colon to distinguish internal metadata (the product hierarchy path) from the message shown to the user. If your custom error message contains a colon, the parser may misidentify where the message begins, causing the displayed message to appear truncated or incorrect. Do not use colons in custom error messages. Use alternative punctuation such as hyphens (-), semicolons (;), and periods (.).

Also avoid the usage of pipe (|) character as this is used internally to separate multiple messages.

For more information on the **Update Scope** field, see [Completing Basic Promotion Settings](https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_promotion_settings_in_the_product_console.htm&release=264.0.0&type=5 "When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.").