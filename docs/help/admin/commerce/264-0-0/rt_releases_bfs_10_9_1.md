---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f888e907fa02be630da06e7f731f7fe0923609276d18b15b2fef246a97aece34
title: April Build Summary (10.9.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_9_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8c5fc31a353cc3cae62de2beec54dcf92ee978507be8ceb0847470a8eb42827
description: Build summary for Modern POS version 10.9.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# April Build Summary (10.9.1)

Build summary for Modern POS version 10.9.1, including what new features and changes it contains.

 
| Feature | Benefit |
| --- | --- |
| **Core Platform** |   |
| [Manual Store Closure Option in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) | Manually close stores in the CMS if the POS app fails, supporting proper store management and data accuracy |
| [UI Updates for WebViews](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) | Improved user experience with the X CTA moved to the top left for easier navigation and webview closure |
| **Integrations** |   |
| [Enhanced Customer Rewards Lookup for Synchrony Integrations](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) | Customers can look up Synchrony rewards without their card, enhancing the checkout experience |
| **Inventory Management** |   |
| [New 'Unreserve' and 'Create Cart' Functionalities in ROPIS](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) | Streamline ROPIS order management with real cart creation and improved UI for quick order identification |
| [Search and Scan Features Added to Inventory Overview Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) | Quickly locate and manage inventory items with added search and scan features, improving accuracy and efficiency |
| **Other** |   |
| [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_9_1.htm&release=264.0.0&type=5) |   |

Core Platform

## Manual Store Closure Option in CMS

What it does: A new option in the CMS allows users to manually close a store if it can't be closed through the POS app, even after reconciling all open tills. This feature makes sure stores can close and manage properly, even in hard times, while keeping operations running smoothly and data accurate.

How to configure in CMS:

1. In CMS, go to **Store Management > Stores**.
2. Edit an existing store.
3. Select **Close Store** on the bottom right.

![The Store section of Point of Sale CMS, where you can choose to close a store.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_close_store.png)

Learn more: [Store Creation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_creation.htm&release=264.0.0&type=5 "Create stores and edit store details in Point of Sale CMS")

## UI Updates for WebViews

What it does: The X for WebViews has been moved to the top left of the screen, providing a more intuitive ‌interface. This change makes it easier for users to move around and close WebViews.

![WebViews in the POS App with the Close X button on the left side.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_punchout_page_ui.png)

How to configure in CMS: No configuration needed as this is the default behavior.

Learn more: [Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience.")

Integrations

## Enhanced Customer Rewards Lookup for Synchrony Integrations

What it does: Customers can look up their Synchrony rewards, even if their card isn't present. This feature enhances the customer experience by providing quick access to reward information, making the checkout process smoother and more convenient.

![The Follow instructions on the Terminal window in the POS app for looking up financing information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_enhanced_synchrony_int.png)

How to configure in CMS: Configure a deep link to open the account lookup flow via terminal if the customer's card isn't present.

1. In CMS, edit your [Cart Options layout](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_custom_cart_options.htm&release=264.0.0&type=5 "Add features that appear on the right side panel of the POS app, such as overrides, void cart, tax-exempt, and so on.").
2. Using the deep link picker, go to **Cart Options**.
3. Select and add "**Financing Account Lookup**".

Learn more: [Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.")

Inventory Management

## New 'Unreserve' and 'Create Cart' Functionalities in ROPIS

What it does: Easily manage Reserve Online, Pickup In-Store (ROPIS) orders with the updated '**Unreserve**' and '**Create Cart**' functionalities. The '**Create Cart**' function now generates a real cart. If the customer decides they no longer want the product, tapping **Unreserve** subtracts the item's quantity from the Allocated inventory bucket and moves it to the **Available** bucket.

![The POS app shows a picked up order complete with customer signature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_8.png)

How to configure in CMS: No configuration needed as this is the default behavior.

Learn more: [Use Reserve Online, Pick Up In Store (ROPIS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.")

## Search and Scan Features Added to Inventory Overview Report

What it does: The **Inventory Overview** report now includes search and scan features, allowing users to quickly locate and manage inventory items. This improvement makes inventory management more accurate and efficient. It also makes sure that stock levels are always up-to-date and easy to find.

![The Inventory Overview Report Filter in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_inventory_filter.png)

How to configure in CMS: No configuration needed as this is the default behavior.

Learn more: [View Product Inventory in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets.")

## Other Feature Enhancements

  
| Title | Description | Help Center |
| --- | --- | --- |
| Valuelink Adyen Certification | Supports refunds to active and inactive Valuelink gift cards, plus activation and loading, for greater customer convenience | [March Build Summary (10.8.1)](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5 "Build summary for Modern POS version 10.8.1, including what new features and changes it contains.") |