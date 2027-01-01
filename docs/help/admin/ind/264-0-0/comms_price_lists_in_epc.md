---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406a1ffd93370dc31ef26ec09018483691f8ce561ce3103d1fc7e280e85154cf
title: Price Lists in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_price_lists_in_epc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_price_lists_in_epc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 527ee6de136f0534fc3a76732ac0cbf6f6f08c1caec3b13161e40d2be11fd8e0
description: To select products in the Industries CPQ Cart, each product must be assigned to a price list. Each price list must be associated with a price book. You can assign more than one base price to a product by creating price list entries stored in different price lists.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Price Lists in EPC

To select products in the Industries CPQ Cart, each product must be assigned to a price list. Each price list must be associated with a price book. You can assign more than one base price to a product by creating price list entries stored in different price lists.

Price lists have the following settings:

- The price list entries assigned to products
- The pricing element charges and adjustments available for creating price list entries
- Any context rules that apply to the price list

Using multiple price lists, you can assign more than one base price to a product by creating price list entries stored in different price lists.

For example, you may want to separate customer pricing from wholesale and employee pricing by creating price lists for each of these categories. You can apply context rules to determine which price list applies.

You can use one price list that contains more than one base price list entry for a single product.

Salesforce requires a price book. Every price list must be associated with a price book. Typically, only one price book is required. You can associate multiple price lists to one price book.

For more information about price books, see [Products Concepts](https://help.salesforce.com/s/articleView?id=sf.products_def.htm&language=en_US) in the Salesforce Help.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Industries CPQ requires users to conduct transactions (create quotes and orders) in a single currency. This currency is specified in the user's My Personal Information settings. When designing pricing for products in the Pricing Designer, ensure that the currency code of the price list entry matches the user's configured currency in My Personal Information. Industries CPQ does not currently offer currency conversion features.

- **[Create a Price List in the Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_price_list_in_the_pricing_designer.htm&release=264.0.0&type=5)**  
    The price list entry defines the product price. When a product has more than one base price list entry in a price list, you can use a context rule to determine which price to apply to the product.
- **[Multiple Price List Entries and Price Changes](https://help.salesforce.com/s/articleView?id=ind.comms_multiple_price_list_entries_and_price_changes.htm&release=264.0.0&type=5)**  
    You can build pricing changes using multiple price list entries that are assigned to a single product with different effectivity dates.
- **[Price Assignment and the Industries CPQ Cart](https://help.salesforce.com/s/articleView?id=ind.comms_price_assignment_and_the_industries_cpq_cart.htm&release=264.0.0&type=5)**  
    Before you can view a product or promotion in the product and promotion lists in the Industries CPQ Cart, you must assign it with a price. To assign a price, you create a price list entry in a price list. The price list entry combines a pricing variable with the appropriate pricing element to form the price.
- **[Best Practices for Price Display Text](https://help.salesforce.com/s/articleView?id=ind.comms_best_practices_for_price_display_text.htm&release=264.0.0&type=5)**  
    Display text for pricing is required and explains the base price, the adjustment or override to the base price, and the price of a bundle with optional products. Follow Salesforce's recommendations for creating display text.
- **[Effectivity Date Ranges for Price List Entries](https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&release=264.0.0&type=5)**  
    The **Effective From** and **Effective Until** date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.
- **[Promotion-Based Adjustments and Overrides for Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_promotion_based_adjustments_and_overrides_for_product_designer.htm&release=264.0.0&type=5)**  
    While you can create products and offers that have discount prices, use promotions to discount a product's offer for certain customers, limited time periods, or specific subsets of products. You can also override or adjust promotions