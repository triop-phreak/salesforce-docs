---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db741506b36fe0878ce85e0a581ece7bd1657ffb0a58c807c84a7b032b6e2263
title: Delivery Estimations for Order Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_del_est_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_del_est_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03ac13c200056f5b8cc98f9bb08430cce76e55096c8ab216b0c87b0f1cdd1496
description: Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Delivery Estimations for Order Management Overview

Provide customers with accurate delivery times by showing delivery dates on your store’s product detail and checkout pages.

Delivery Estimations work with B2C Commerce only. To use Delivery Estimations, you need an Order Management Growth license and the Omnichannel Inventory license.

Order Management supports Canadian Post, FedEx, Royal Mail, UPS, and USPS as managed shipping carriers, which get shipping information directly from the carrier. This direct shipping information is available only in the USA, UK, and Canada. For other shipping carriers and countries, Order Management uses manually entered, static shipping times.

Order Management gathers shipping data through one of two methods. It can use the static delivery data that is entered directly into your org during setup or it can use standard routing. Standard routing uses live data sent from supported shipping carriers. When processing data through standard routing, Order Management uses approximate postal or ZIP codes. A single postal code is used to represent itself and all adjacent codes. This ensures accurate estimations while maintaining acceptable processing speeds.

- **[Delivery Estimation Prerequisites](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_prereqs.htm&release=264.0.0&type=5)**  
    After you install, configure, and turn on both Order Management and Omnichannel Inventory, there are a few prerequisites for Delivery Estimations.
- **[Configure Commerce Delivery Service for B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_configure_commerce_delivery_service.htm&release=264.0.0&type=5)**  
    Configure the Commerce Delivery Service (CDS) Commerce App to forecast delivery dates using your fulfillment locations, real-time inventory, processing and cutoff times, and carrier transit times. The estimated delivery dates appear on the Checkout and Product Detail pages on your Storefront Next site.
- **[Set Up a Delivery Estimation](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_create_estimation.htm&release=264.0.0&type=5)**  
    A delivery estimation contains information about a store and sales channel, including hours, processing times, and whether the store or sales channel support Buy Online Pickup In Store (BOPIS). The delivery estimation sets processing and store hour information for an entire location group. You can change this information for individual locations on the Location Assignment tab.
- **[Enable Buy Online Pick Up in Store (BOPIS)](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_enable_bopis.htm&release=264.0.0&type=5)**  
    The Buy Online Pick up In Store (BOPIS) feature increases flexibility and gives shoppers an option to get orders sooner.
- **[Connect the Delivery Estimation Service to B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_connect_to_commerce.htm&release=264.0.0&type=5)**  
    Create a B2C Commerce connection with Order Management so that the B2C instance can communicate with the Commerce Delivery Service.
- **[Configure Delivery Estimation for a B2C Store](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_config_for_b2c_store.htm&release=264.0.0&type=5)**  
    Connect the Commerce Delivery Service to your B2C store and implement the delivery estimation service for checkout. Use this section as a guideline only. Your configuration may differ.
- **[Enable and Sync a Delivery Estimation](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_sync_to_cds.htm&release=264.0.0&type=5)**  
    After you’ve configured estimations and shipping, and you’ve connected Commerce Delivery Services to B2C Commerce as necessary, enable your delivery estimation.
- **[Configure Processing Times for Order Management Delivery Estimations](https://help.salesforce.com/s/articleView?id=commerce.om_del_est_processing_time.htm&release=264.0.0&type=5)**  
    Fulfillment times can vary depending on the product and the location fulfilling the order. Define processing times at the location level, category level, item level, or a combination. This granular level of processing data provides more accurate delivery estimates.
- **[Preview a Delivery Estimation](https://help.salesforce.com/s/articleView?id=commerce.om_de_preview.htm&release=264.0.0&type=5)**  
    After you configure your delivery estimations, use the preview function to see how long it could take to ship and fulfill various items across your org. You can also preview when an order will arrive when a shopper creates an Buy Online Pickup in Store (BOPIS) order.

#### See Also

- [Preview a Delivery Estimation](https://help.salesforce.com/s/articleView?id=commerce.om_de_preview.htm&release=264.0.0&type=5 "After you configure your delivery estimations, use the preview function to see how long it could take to ship and fulfill various items across your org. You can also preview when an order will arrive when a shopper creates an Buy Online Pickup in Store (BOPIS) order.")
- [Commerce Delivery Service and Order Fulfillment](https://help.salesforce.com/s/articleView?id=commerce.om_cds_overview.htm&release=264.0.0&type=5 "Configure fulfillment from start to finish by using Commerce Delivery Service (CDS).")