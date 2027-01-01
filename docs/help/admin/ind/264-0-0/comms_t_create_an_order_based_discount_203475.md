---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61027083e97d2276e7300797be6ff7c3ccffb3c2e57d9b1c257cbdc51251e28b
title: Create an Order-Based Discount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_an_order_based_discount_203475.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_order_based_discount_203475.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2005042a987373d49d57ef1595691c37eb8d8930c3423621acb9b290831c4f44
description: Order-based discounts allow you to identify, create, and apply a discount for items in the same Industries CPQ Cart where you created the discount. You can apply the discount towards a specific product or a collection of products (catalogs or categories) or to all items in the Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Order-Based Discount

Order-based discounts allow you to identify, create, and apply a discount for items in the same Industries CPQ Cart where you created the discount. You can apply the discount towards a specific product or a collection of products (catalogs or categories) or to all items in the Cart.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Create a Discount for a Single Order or Multiple Order Items

As a product administrator, you determine the need to create a Holiday Season discount for all iPhone accessories. You apply a 10% discount towards iPhone accessories for 3 months starting from November through January. The Holiday Season discount is an order-based discount that applies to individual products and catalogs that are added as part of the same Industries CPQ Cart.

1. From the App Launcher, search for Vlocity Product Console in the quick find search.
2. In the Product Console, follow the steps listed in [Defining a New DiscountDefine a New Discount in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_a_new_discount_in_the_product_console_203224.htm&release=264.0.0&type=5 "To use Discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. There are validations that check for the existence of the Time Policy created by the job and errors occur if something is required.") to create an order-based discount.
3. Select Order for Discount Type.
4. Select the option, Applies to All Items in Cart, for bulk purchases. When you select this option, the New Discount Item button on the Discount Items facet is disabled.
5. Click **Save**.
6. Apply and view the order-based discount:
    1. Create a new order for your B2C price list.
    2. In the order header, click **CPQ** to launch the Cart.
    3. Select the B2C price list. When you select the price list, the Products list will display all available, eligible, and qualified products.
    4. Select the product to which you want to apply the discount and click **Add to Cart**.
    5. Click the Discounts tab.
    6. Select the discount you want to apply to the product and click **Add to Cart**.
    7. Click **Submit Order**. After you submit the order, you can view the discount for the order.