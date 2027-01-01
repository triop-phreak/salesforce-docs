---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e586b584a8071efb347917007ac8ae8bb6b9e286d9b47d8a3cfd5dcf951da926
title: Standard Pricing for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_commerce_pricebooks.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_commerce_pricebooks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0ecb5f4b84976d5a2da0bbc71b8c1a53e05d4e01a489f955aa2092ad83c055b
description: To set up standard pricing for your B2B store, configure standard and custom price books and buyer groups. Highlight reduced pricing for customers by configuring a strikethrough price book.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Standard Pricing for B2B Stores

To set up standard pricing for your B2B store, configure standard and custom price books and buyer groups. Highlight reduced pricing for customers by configuring a strikethrough price book.

To support pricing strategies and procedures for complex use cases, such as subscription pricing, configurable products and bundles, custom pricing procedures, pricing recipes, and price adjustment matrices, use Advanced Pricing for Commerce Powered by Revenue Cloud. If you choose to use advanced pricing, you must set up standard pricing, and then also complete additional setup steps. For information, see [Advanced Pricing for B2B Commerce Powered by Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_advanced_pricing_for_commerce_stores.htm&release=264.0.0&type=5 "Advanced Pricing for Commerce Powered by Revenue Cloud is required in order to use complex or advanced B2B Commerce features.").

- **[Set Up Pricing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_set_up_pricing.htm&release=264.0.0&type=5)**  
    Select a price book and a pricing strategy. Physical products require a price book entry without a Product Selling Model (PSM) to show pricing on category and search pages. If a product only has a PSM with no base price, the price doesn’t show on the search or category pages.
- **[Buyer Groups, Entitlements, and Pricing Strategies for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&release=264.0.0&type=5)**  
    Set up buyer groups, entitlements, and price books to customize product visibility and pricing for each buyer in your store. Here are three examples of strategies you can consider for your store.
- **[Set Up a Standard Price Book](https://help.salesforce.com/s/articleView?id=commerce.comm_standard_pricebook.htm&release=264.0.0&type=5)**  
    All products in your B2B store must be included in the standard price book before you can add them to custom price books for specific stores or buyer groups. You can have only one standard price book.
- **[Add a Product to a Custom Price Book](https://help.salesforce.com/s/articleView?id=commerce.comm_products_pricebooks.htm&release=264.0.0&type=5)**  
    You can add products that are in your standard price book to a price book tailored for a specific store or buyer group. You can then manage the products in the custom price book for the audience.
- **[Create a Buyer Group or Store Price Book for B2B Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_assign_pricebooks.htm&release=264.0.0&type=5)**  
    To display prices to your customers, create a buyer group or store price book. You can assign a price book to buyer groups, stores, or both, but you must have at least one. When you assign a price book to a store, any customer who can access the store is eligible for prices within that price book. When you assign a price book to a buyer group, the accounts associated with that buyer group are eligible for prices within that price book.
- **[Set Up a Pricing Strategy in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_priority_pricing.htm&release=264.0.0&type=5)**  
    In a B2B store, a buyer can be a member of multiple buyer groups, or multiple price books can be associated with a buyer group or store. So it’s possible that an individual buyer can have multiple price books assigned to them. When multiple prices are available to a buyer, you can set a pricing strategy to determine which price is shown.
- **[Set Up Lowest List Price Compliance](https://help.salesforce.com/s/articleView?id=commerce.comm_setup_lowest_list_price.htm&release=264.0.0&type=5)**  
    When you announce a promotion or price reduction, a European Union (EU) mandate requires that stores must show the lowest price for a product over the past 30 days. If the original price is displayed and is greater than the list price, the lowest list price also displays. B2B stores must show the lowest price and any price adjustments for guest users but don’t need to show it for logged-in users. For new stores, the Lowest List Price component is included on the Product Details page. For existing stores, you must add the component to the page. After this feature is enabled, you can’t disable it.
- **[Set Up a Strikethrough Price Book to Highlight Discounts](https://help.salesforce.com/s/articleView?id=commerce.comm_original_pricebook.htm&release=264.0.0&type=5)**  
    To highlight a discount that you granted to a buyer, you can show a strikethrough price next to the negotiated price. It’s called a strikethrough price because the value is shown with a line through it. The strikethrough price is the product’s original price or manufacturer’s suggested retail price (MSRP). The strikethrough price book is automatically created with your B2B Commerce store.
- **[Set Up Tiered Pricing for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_pas.htm&release=264.0.0&type=5)**  
    Offer your buyers discounts for bulk purchases by setting up tiered pricing based on the number of items purchased.
- **[Add a Third-Party Custom Pricing Service Provider](https://help.salesforce.com/s/articleView?id=commerce.comm_add_third_party_pricing_provider.htm&release=264.0.0&type=5)**  
    You can optionally integrate a third-party service for pricing in B2B stores by using AppExchange packages.