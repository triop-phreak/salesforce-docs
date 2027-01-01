---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f94da905c16a335b8a9645f6872a39a26c72b47f3fc00c1fe2398af955bb30ef
title: December Build Summary (9.6.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_9_6_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2d6852d500206327ad8c1ab90893f2af9129ca8df14df8b15a9b3df18ae3b8a
description: Build summary for Modern POS version 9.6.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# December Build Summary (9.6.1)

Build summary for Modern POS version 9.6.1, including what new features and changes it contains.

9.5.1 was an internal-only release for work done during a code freeze. Intentionally skipped numbers for public release 9.6.1. Access all new features and enhancements listed in 9.6.1.

## Overview of All Features

 
| Theme | Feature |
| --- | --- |
| API | [Adyen API Upgrade](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Cart/Checkout | [Linked Products Cart Tracking](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Core Platform | [Product Forms](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| EJ/TLog/JSON Export | [Show Warning Message for CSV / TSV / RetailNext Order Download Export Jobs](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| EJ/TLog/JSON Export | [Void Cart Item Export](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| EJ/TLog/JSON Export | [Order status Is Not Updated in POSlog for In-Store Fulfillment](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Feeds Import / Data Export | [Enhanced Successful Order Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Feeds/Import Data | [Feed Validations](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Inventory Management | [Make Shipment ID Searchable and Show on ASN Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Inventory Management | [Store-to-Store (STS) and Return to Vendor (RTV) Destination Store lookup](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Inventory Management | "[Inventory Bucket for Mismatch/Damaged Items](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Offline | [Verifone SAF](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Offline | [Offline | Maximum allowances > POS UX improvements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Offline | [Offline | Maximum allowances > Offline | Maximum allowances > CMS UX copy](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Offline | [Offline Network Reachability](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Omnichannel | [Reserve Online, Pick Up in Store (ROPIS)](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Receipts | [New Tags for Both Email and Print Receipt Templates](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Reporting | [EJ Report Filter Enhancements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |
| Other | [Other Feature Enhancements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_6_1.htm&release=264.0.0&type=5) |

## API

## Adyen API Upgrade on Server (EOL April - 2024)

What it does: Ability to trigger an inventory adjustment if there's a sale or a return.

How to configure: [https://labs.predictspring.com/cms/custom-api/create/new](https://labs.predictspring.com/cms/custom-api/create/new)

SALE\_INVENTORY = This event indicates that an item (or items) has been sold. If this event is triggered, the expectation is that the inventory for the specified item(s) decreases.

RETURN\_INVENTORY = This event indicates that an item (or items) has been returned or exchanged. If this event is triggered, the inventory for the specific item(s) increases or adjusts in some manner if it's an exchange.

![See the add-ons associated with a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_product_details.png)

![Add-ons are associated with a main product in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_add_on_cart.png)

## Cart/Checkout

## Add-On Products

What it does: Ability to link sub-products to a parent product in the cart. Common use cases include warranty, embroidery, linked accessories like charms for jewelry, or component furniture add-ons. Available add-ons can be displayed on the Product Detail Page (PDP) with the ability to have them added to the cart. Merchants can also configure Return Policy to permit or forbid refunds for add-ons during the return.

Learn how to configure: [Configure Add-On Products in the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_add_on_products_configure.htm&release=264.0.0&type=5 "Configure and implement add-on products on the POS app. Add-ons are specific to a product in the cart. For example, a warranty for jewelry and furniture or an embroidery charge (SKU) linked to an item to be monogrammed are add-ons. Add-ons appear on the product details page (PDP) with an option to add them to the cart. You can also control whether add-ons are eligible for refunds during the return process.")

## Product Forms

What it does: Product Forms permit you to link forms to specific products in the POS app, enabling you to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like Insurance and Protection Plans.

![An Product Form Window in the POS App, asking you to enter informatin about embroidering.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_prod_forms.png)

Learn More: Review [Set Up Product Forms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_product_forms.htm&release=264.0.0&type=5 "The Point of Sale product forms are designed to link forms with specific products in the POS app, allowing merchants to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like insurance and protection plans.") for instructions on how to create a Product Form, linking a form to a product, and how to access reporting.

## EJ/TLog/JSON Export

Announcement: Deprecation of CSV / TSV / RetailNext order download formats

CSV, TSV, and RetailNext exports are limited subsets of order data and will be deprecated in 2024. For full functionality, use JSON or XML formats.

![The Export File Type, marked as CSV, in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_csv_json_export.png)

Learn More: [Configure and Manage Export Jobs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_jobs.htm&release=264.0.0&type=5 "Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.")

## Void Cart Item Export

What it does: Enhanced export of items in a cart if voided via a webhook API. This provides real-time data you can store and refer to in LP audits, for example.

How to configure the webhook: [https://labs.predictspring.com/user/login](https://labs.predictspring.com/user/login)

Endpoint Name: VOID\_CART

Integration Type: HTTP\_POST

Learn More: [Orther webhooks, Void Cart](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#retail-cloud-webhook-summary)

## Order Status Updated in POSLog for In-Store Fulfillment

What it does: Real-time JSON/POSLog order posting for Buy Online, Pick up in Store. Ability to create a webhook for the export of a store fulfillment event for Buy Online, Pick up in Store.

Learn More: [POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online.")

## Enhanced Successful Order Report

What it does: Ability to filter through a search by FILE/API export status to help you get to a list of relevant orders, faster.

![File Export Status and API Export Status fields in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_successfull_orders_rept.png)

Learn More: [Successful Orders in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_successful_orders.htm&release=264.0.0&type=5 "View key sales transaction data such as order date, store ID, gross sales, and external order references in Point of Sale CMS. Monitor and analyze your sales operations.")

## Feeds/Import Data

## Tax Class Column + Validation

What it does: Tax Class column is now mandatory in tax feed imports. Enhanced functionality has been added to validate mandatory fields.

How to configure: In the field mappings, create a mapping that maps the tax class field onto a Point of Sale product field. Finally, configure the Product Field to read the tax class server setting so that it matches the Point of Sale product field name in the product Field Mappings.

Learn More: [Tax Rates Feed & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_tax_rates.htm&release=264.0.0&type=5 "Point of Sale has the capability of calculating taxes via its tax engine. This tax engine relies on a tax feed that provides information about various taxes and rates that are applicable to products in different locations. If required, the tax engine can also compute the value-added tax (VAT) components out of a product price that already has VAT built into it for print and reporting purposes.")

## Inventory Management

## Make Shipment ID Searchable and Show on ASN Report

What it does: Ability to search an ASN report by Shipment ID in CMS and POS app.

How to access in CMS: [https://labs.predictspring.com/cms/asn/asns](https://labs.predictspring.com/cms/asn/asns)

![The Search by Shipment ID window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_search_shipment_id.png)

Learn More: [View Advanced Shipping Notice Report in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_asns.htm&release=264.0.0&type=5 "View details of received inventory or start the receiving process from different stores. Access the report in Point of Sale CMS or configure a deep link in the POS app.")

## Store-to-Store (STS) and Return to Vendor (RTV) Destination Store ID Lookup

What it does: Ability to search for STS Transfer and RTV lists by Store ID in POS app.

![Enhanced RTV and STS transfer list search in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_sts_rtv_id_lookup.png)

Learn More About Creating STS Transfers and RTVs: [Manage Store to Store Inventory Transfers in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.")[Manage Return to Vendor Transfers in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse.")

## Tracking Inventory Movement in POS App

What it does: This feature provides merchants with access to a product's current availability, allowing them to adjust [inventory buckets](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_adjust_inventory_buckets.htm&release=264.0.0&type=5 "Change the inventory details for a product in Point of Sale CMS.") and designate them as "Not for Sale." Specifically, they can adjust the product's "Floor Demo," "Not for Sale" for Item Adjustments, and "Return" for Return to Vendor (RTV) transfers if an inventory adjustment deep link is configured. These adjustments are exclusively applied at the store level, establishing their relevance to the app's current store.

![The Inventory Movement window in the POS app that shows how much inventory currently exists.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_move_inventory.png)

How to configure: Add a deep link to your layout

![The Inventory Bucket Adjustment setting in the Select a Deep Link section of the Retail Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_inventory_mgmt_bucket_cms.png)

Learn More: [Manage Inventory with Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage_inventory.htm&release=264.0.0&type=5 "Use the Inventory Movement feature to access a product's current availability and adjust inventory buckets.")

## Offline

## Verifone SAF

What it does: Verifone terminals support “Store and Forward” (SAF) processing for offline transactions. In this mode, the terminal provides local transaction approval and denial. This permits the POS app to still be able to perform credit card transactions while network connectivity is lost. Transactions that support this feature include Sales, Returns, and Reset Tenders (voids).

How to configure: Configure on your terminal and in CMS

![The Pending Orders screen on the POS app that shows all pending orders and the Force Sync button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_saf_pos_flow.png)

Learn How to set up: [Set Up Verifone Store and Forward (SAF)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_saf.htm&release=264.0.0&type=5 "Configure Verifone Store and Forward (SAF) so the Point of Sale (POS) app keeps processing credit card transactions if the network isn't working.")

## Maximum allowances

What it does: Ability to set a maximum $ amount for transactions and sessions while offline.

How to configure: [https://labs.predictspring.com/cms/stores/configuration/offline](https://labs.predictspring.com/cms/stores/configuration/offline)

![The Maximum Allownaces settings in the POS Offline setup section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_max_allowances.png)

Learn More and Offline Support: [POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online.")

## Offline Network Reachability

What it does: Ability for stores with short, infrequent network outages to stay online if the system detects if there's a disconnection from the local network. In offline mode, the app switches to Offline even if connected to WiFi/Ethernet if there's a service outage. Turning on this setting can delay the switch to offline. Disabling this setting indicates your POS goes into Offline mode as expected and comes online after five successful health check calls (at 5-second intervals).

![POS Offline Settings Offline Detection in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_offline_detection.png)

How to configure: [https://labs.predictspring.com/cms/stores/configuration/offline](https://labs.predictspring.com/cms/stores/configuration/offline)

Learn More: [POS Offline Detection](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_offline_detection.htm&release=264.0.0&type=5 "Point of Sale monitors the device network connection to determine connectivity status.")

## Omnichannel

## Reserve Online, Pick Up in Store (ROPIS)

What it does: Allows customers to reserve items online at a nearby store for a product trial before making a purchase. This feature is initiated by ecommerce, while POS initiation is reserved for "Try at Store" orders.

After you book online, the store gets an order. The items you ordered are given to the store and ready to be delivered. This is like buying online and picking them up in store.

After the order is received by the store, the items are allocated and an associate packs the items. After the order is ready for pickup, the customer is sent a notification, and they come to the store to try the items before purchasing.

![The POS app shows the display of the customer phone number and email address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_3.png)

Learn More: [Use Reserve Online, Pick Up In Store (ROPIS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.")

## Receipts

## New Tags for Email and Print Receipt Templates

What it does: New tags to show the data are now available in email ‌and print receipt templates:

- Shipping Method Type
- Sub Omni Fulfillment Type
- Delivery Date
- Pickup Date
- Quote ID (email only)

How to configure: Add tags to your template via [https://labs.predictspring.com/cms/layouts](https://labs.predictspring.com/cms/layouts)

Learn More about creating and updating layouts: [Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.")

See full list of Tags: [Configure Email Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&release=264.0.0&type=5 "Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.") | [Configure Print Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&release=264.0.0&type=5 "Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.")

## Reporting

## EJ v2

What it does: Updated Electronic Journal with advanced filtering and search capabilities. EJ v1 lives in parallel with EJ v2 until April 2024. In April of 2024, EJ v1 becomes deprecated. Provide feedback to your Salesforce Customer Success representative if you have any!

How to access: [https://labs.predictspring.com/cms/custom-api/create/new](https://labs.predictspring.com/cms/custom-api/create/new)

![The Electronic Journal settings in Retai Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_ej_config.png)

Learn More: [View and Edit Electronic Journal Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_electronic_journal_overview.htm&release=264.0.0&type=5 "Customize filters for transaction research and record store transactions in Retail Cloud.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Fiscalization (Italy) - Multitender Refund | If the original payment method is multitender, the system allows for a refund to multitender in versions 9.6.1 and later. | [Fiscalization Requirements for Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_italy.htm&release=264.0.0&type=5 "Set up Epson FP90III RT model printer and configure Point of Sale CMS to gain fiscalization compliance in Italy.") |
| Only apply to Order Search Layout to Order History | Revision to have Order Search Layout only apply to Order History where previously it applied to Returns and Exchanges. | [View Order History on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5 "The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow.") |
| iOS 17 Support | Point of Sale's application has been tested and approved for use with iOS 17. | N/A |
| Eliminate long default query on audit log page | Act to search Audit Logs before results populate where previously all load as default. | N/A |
| Italy: QR code for lottery | Ability to print QR Lottery Code on receipts for Italy's merchants. | [Fiscalization Requirements for Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_italy.htm&release=264.0.0&type=5 "Set up Epson FP90III RT model printer and configure Point of Sale CMS to gain fiscalization compliance in Italy.") |
| BOPIS + BOFIS Event Posting | Ability for merchants to post details of a BOFIS and BOPIS order through file export or webhook. | [Manage Buy Online, Pickup In Store (BOPIS) Orders in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bopis.htm&release=264.0.0&type=5 "Configure and process Buy Online, Pickup In Store (BOPIS) orders in the POS app.") [Manage Buy Online, Fulfill In Store (BOFIS) Orders in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bofis.htm&release=264.0.0&type=5 "Process Buy Online, Fulfill In Store (BOFIS) orders in the POS app. Store associates pack, ship, and manage orders fulfilled from the store.") |
| Firebase event tracking | Firebase is a set of Backend cloud computing services and application development platforms provided by Google. Salesforce supports this integration, allowing merchants to receive debugging and logging information. | N/A |
| New Till Nouns for Voice Command | Enhanced capability to create, reconcile, and get summary of tills with Speech Recognition beta. | [Configure Speech Recognition (Beta) in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_speech_recognition_beta.htm&release=264.0.0&type=5 "Turn on speech recognition in the POS app to streamline workflows. With voice commands, users can efficiently access features, turning on hands-free operation, and enhancing accessibility. Configure custom voice commands and deep links in CMS to tailor the experience for different languages and actions within the app.") |
| GiveX as Gift Card Provider | Expanded functionality with POS to accept GiveX gift card payments. | [Integrate Givex Gift Cards](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_gift_card_givex.htm&release=264.0.0&type=5 "Point of Sale's POS supports gift card integration with Givex. Learn how to configure a Givex account with the supported functionality.") |