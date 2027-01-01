---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bc53955437c092cc3faaa00ab291262774b0ea3a3c7d30102d6d390e0689d9a
title: Configuration of Products in Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuration_of_products_in_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuration_of_products_in_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bd70a1ad81e160cb140ebdd8a139e595eb1cc93cd9d7e1a7840b3d21d0626a9
description: When you create a promotion, you must add and configure at least one product to it. You also need to set the product quantities, a time plan, product hierarchy, and context rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuration of Products in Promotions

When you create a promotion, you must add and configure at least one product to it. You also need to set the product quantities, a time plan, product hierarchy, and context rules.

You can add products to promotions in several ways:

- One or more single products
- A group of products contained in a product bundle
- Multiple product bundles
- Any combination of single products and product bundle

You may find it more convenient to group products together in bundles before adding them to a promotion, instead of putting products in a promotion to group them.

## Minimum, Default, and Maximum Quantity

After you add a product to a promotion, you can edit the product's minimum, default, and maximum quantities within the promotion. These quantities are referred to as cardinality. For example, you can add a product bundle that includes two optional products. You can edit these two products to be required in the promotion. See [Adding a Product to a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_add_a_product_to_a_promotion_in_the_pricing_designer.htm&release=264.0.0&type=5 "When you add one or more products to a promotion, you determine what actions occur when the promotion is added to the cart, and then edit the minimum, default, and maximum quantity of the product(s) where applicable. The same promotion applies to all versions of the same product.").

## Time Plan Hierarchy

If you do not specify a different time plan for a product in a promotion, the promotion's time plan is inherited by the product. However, you can choose to limit the duration of a change in the product's price. For example, you can create a promotion that has a two-year commitment duration. But the price of a product within the promotion can be discounted for a six-month time plan only, and resume regular pricing for the remaining 18 months of the promotion's time plan.

## Product Hierarchy in a Promotion

You can nest products under another product. For example, you can add Product A to the promotion. Then you can add Products 1, 2, and 3, and designate Product A as the Parent Offer Product.

## Context Rules and Promotions

You can apply context rules to a promotion so that specific promotions qualify for purchase depending on whether the account meets certain conditions, such as an account's status or service level agreement. See [Qualification Rules for Products and Promotions](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_products.htm&release=264.0.0&type=5 "You can use context rules with a qualification rule type to control displaying products in the Qualified or Disqualified tabs in the product list in Industries Cart. The qualification rule evaluates the account's eligibility to add the product to the cart based on the defined rule conditions.").