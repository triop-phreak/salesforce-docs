---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1890151747e6f4b20a2357f04535dc2ab61cd1930c9db85537d2e619f6588d16
title: Promotions in the Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_promotions_in_the_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_promotions_in_the_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 178843474ff8d912ae9a991b569b68b55f176d86bbf702ad96744b7f87b0dc1e
description: Promotions offer a variety of capabilities. You can configure the cart so that agents or customers can add a promotion list to the cart. You can create more than one promotion to apply to a product or product bundle. You can apply promotions to new or existing line items in the cart. You can use follow-on promotions, apply penalty fees, and define service continuation after a promotion expires.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Promotions in the Product Catalog

Promotions offer a variety of capabilities. You can configure the cart so that agents or customers can add a promotion list to the cart. You can create more than one promotion to apply to a product or product bundle. You can apply promotions to new or existing line items in the cart. You can use follow-on promotions, apply penalty fees, and define service continuation after a promotion expires.

Promotions allow you to determine pricing in several ways:

- Discount the price of a product in a promotion without updating the product hierarchy or price book.
- Apply promotional discounts to products that are already assets.
- Automatically charge a penalty if the customer does not fulfill the promotion’s time commitment.
- Create promotions which begin automatically as soon as a previous promotion ends.
- Automatically continue or discontinue the subscription of a promotion’s products based on the customer’s request.

You can create products and offers with discount prices. Promotions offer additional functionality.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Promotions and Discounts for Energy Customers

You can create a promotion to reduce electric bills over the winter for customers that purchase smart thermostats.

You can create a dual-fuel discount for customers that purchase both electricity and gas.

You can give customers in deregulated markets a discount after a year of service to encourage retention.

## Products within Promotions

A promotion applies to at least one product. You can add to a promotion both individual products and product bundles. Then you can change the pricing and cardinality of any product in the promotion.

As part of the promotion’s settings, you determine:

- Time commitment: How long the customer must subscribe to the promotion’s products
- Changes to pricing and time frame: Whether the products of the promotion are changed by an adjustment or override, and for what length of time
- Whether the promotion appears in the Promotions list of the cart

## Price Lists, Products, and Promotions

You create Quotes, Order, and Opportunities based on price lists to show eligible products and promotions that you can add to Industries Cart. Price lists contain price adjustments, and promotion discounts are created using price adjustments. You must define promotions in the same price list as the products you want to see available in Industries Cart. This means if you have the same product in several different price lists for which you want to create a promotion, you must add that promotion to each price list.

- **[Differences Between Promotions and Discounts](https://help.salesforce.com/s/articleView?id=ind.comms_differences_between_promotions_and_discounts.htm&release=264.0.0&type=5)**  
    In the shared product catalog, you can use, adjust, or override the base prices of products in product bundles.
- **[Create a Promotion in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_promotion_in_epc.htm&release=264.0.0&type=5)**  
    To create a promotion, you define basic settings and add products to the promotion. You can change the pricing of products, and add context rules to the promotion.