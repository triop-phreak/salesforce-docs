---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2740243b760e38d26ef32c3ad3d083338b1cde835e5a49ec082e6e8e54430fe9
title: Create a Shipping Promotion Rule in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_shipping_promotion_rules_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_shipping_promotion_rules_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629a5a14a63e2e41eeec673d2f4e65a876f47314d2b299ae9354f9b5a2ae2f31
description: A shipping promotion applies to shipping costs, for example Free shipping on orders over $100. Because a cart can contain multiple shipments, a product shipping promotion is applied to each shipment individually.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Shipping Promotion Rule in B2C Commerce

A shipping promotion applies to shipping costs, for example Free shipping on orders over $100. Because a cart can contain multiple shipments, a product shipping promotion is applied to each shipment individually.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Online Marketing** | **Promotions**.
2. Click **New**.
3. Enter or select the general promotion information and click **Apply**.
    
    The Promotion Rule section opens.
4. For the Promotion class, select **Shipping**.
5. Select a promotion type.
6. Specify the discount. When entering a cash amount, don't include a currency symbol.
7. To tier discounts, click **Add** and add another discount. This isn't compatible with Combination of Shipment-Qualifying Product rules.
    
    Make sure your tier thresholds are unique. For example, you can't create two tiered discounts that both trigger at $100.
8. To specify qualifying products:
    
    - For Amount or Number of Shipment-Qualifying Products rules, click **Edit**, select a qualifier, operator, value, catalog, and click **Save**.
    - For Combination of Shipment-Qualifying Products rules, click **Add** and specify how many qualifying products are necessary. Then click **Edit** and define the product group. If you add products but don't define a product group, the promotion can never trigger.
    
    When you specify qualifying products, only these products receive the discount. Otherwise, all products in the order are considered qualifying and receive the discount.
9. To specify applicable shipping methods, click **Edit**, select shipping types, click **Assign**, and click **Save**.
10. To alert customers that their order is approaching a discount promotion, select **Alert**. Enter the merchandise total amount that is required to trigger the alert.
11. Specify restrictions (for Number of Shipment-Qualifying Products).
    
    If you don't specify restrictions, the promotion applies even if the shipment contains some non-qualifying products.
12. To limit how many times a promotion apply on multi-shipment orders, set a Maximum Application. This isn't compatible with Combination of Shipment-Qualifying Product rules.
    
    When you set a Maximum Application, the promotion applies to the specified number of shipments, starting from most expensive. Otherwise, the promotion applies to all shipments.
    
    For example, you specify a maximum application of two and the shipment totals are: $130, $170 and $250. Only the $250 and $170 orders receive the promotion.
13. Click **Apply**.