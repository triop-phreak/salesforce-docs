---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7265ffddcd1af834b731be7e56e45fa5e163c572061733fe64c82804057280
title: Temporary Baskets in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_temporary_baskets_in_b2c_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_temporary_baskets_in_b2c_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d97f4a1a7f416fe9538f6de711ef348e3d65ff326db969c40d2f13721ece26ea
description: A temporary basket calculates totals, promotions, and availability for a purchase without affecting the shopper’s regular storefront basket. Learn what temporary baskets are, how they differ from shopper baskets, and when to use them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Temporary Baskets in B2C Commerce

A temporary basket calculates totals, promotions, and availability for a purchase without affecting the shopper’s regular storefront basket. Learn what temporary baskets are, how they differ from shopper baskets, and when to use them.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Use the temporary basket API to create a temporary basket in the B2C Commerce system. The Shopper Baskets Script API, Open Commerce API (OCAPI), and SCAPI support temporary baskets, including pricing, promotions, coupons, inventory, shipping methods, order creation, and reopening an order. B2C Commerce populates a temporary basket with all the data required to ready the basket for checkout. A temporary basket differs from a shopper basket in the following ways:

- Basket lifetime is limited to 15 minutes of inactivity.
- A shopper can have up to 10 (default 4) temporary baskets. To configure the number of temporary baskets, in Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Basket Preferences** and set the Temporary Baskets per Customer value.
- Available to all shoppers, including guests, registered shoppers, and agent use cases

A temporary basket performs all the necessary calculations to generate accurate totals, line items, promotions, and availability without affecting the regular shopper storefront basket. Use the results of the temporary basket calculations to display purchase information for items added to the temporary basket, and use the same calculations for temporary basket checkout.

A temporary basket is intended for specific use cases. For example:

- A shopper wants to purchase an item that isn't added to their normal shopping cart.
- A shopper taps an Apple Pay button on a product display page to buy now without affecting their current storefront basket, which contains line items for an unrelated purchase.
- A shopper taps a reorder button on an order history page to repeat a past purchase without affecting their current storefront basket, which contains line items for an unrelated purchase.
- A shopper taps an order button on a wish list page to purchase one or more items without affecting their current storefront basket, which contains line items for an unrelated purchase.
- A merchant shares a link through social channels that generates a temporary basket for promotional items.
- A customer support rep sends a Buy Now link with pre-set products so the shopper can check out without passing payment details to support.

#### See Also

- [Configure Basket Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&release=264.0.0&type=5 "Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.")