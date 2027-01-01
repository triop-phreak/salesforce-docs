---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65eb614477048ff79cf192b14b4bdbf527e1bd0a28b0d72096bb1a32a71a8fcd
title: June Build Summary (10.1.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_1_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47ce905042222b3365c997c95dbb632109b876703f142c6b497969f7860a1cb7
description: Build summary for Modern POS version 10.1.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# June Build Summary (10.1.1)

Build summary for Modern POS version 10.1.1, including what new features and changes it contains

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| Core Platform | [Associate 360](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | New page that shows an associate their key performance metrics for better benchmarking (available in versions 10.0.1 and later) |
| Core Platform | [App configuration segmentation](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Target each app configuration to specific combinations of devices, roles, and locations. Consider a scenario where a store needs different app functionalities for managers and associates. Managers need a special app setup, like access to performance reports. Associate workers need a less special setup. |
| Core Platform | [Retain Quote ID](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | If Point of Sale is the controller of quotes, merchants can select to keep the same quote ID if editing a quote. |
| Analytics / Reporting | [Tender Reconciliation Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Report ‌connections mismatches between order total and total tendered, giving you greater visibility to payment discrepancies |
| Inventory Management | [Inventory Lookup on Product Display Page (PDP) via SPIs](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Ability to show inventory by proximity to store location and estimated delivery date |
| Inventory Management | [Inventory Overview: Group by Variant](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | View inventory by variant ID |
| Inventory Management | [Serialized Inventory - Cycle count, adjustments](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Expanded inventory operations to support Cycle Counts and Adjustments for serialized inventory |
| Payments | [Deposits at line level](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Ability to take an initial payment on a product that hasn't shipped, been fulfilled, or is being held |
| Payments | [Checks as Tender Type for No Receipt Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Ability to accept checks as a tender for nonreceipted returns |
| New Receipt Tags | [New tags for Pay by Link Templates](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Added discount total, shipping total, and order total to Share Payment Link Email and Print Template |
| Other Feature Enhancements | [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_1_1.htm&release=264.0.0&type=5) | Various |

## Core POS

## Associate 360

What it does: New page that shows an associate their key performance metrics ‌ for better benchmarking. Quotes are optional.

How to configure: Set up the deep link on any layout you like

![The Associate 360 Deep Link in the POS ap.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_associate_360_pos.png)

Learn more: [Access Associate 360 Report on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_associate_360_pos.htm&release=264.0.0&type=5 "Track assocate's individual productivity. Use snapshots of key metrics to better benchmark and course-corret relative to targets that determine performance and compensation.")

## App Configuration Segmentation

What it does: Target each app configuration to specific combinations of devices, roles, and locations. Consider a scenario where a store needs different app functionalities for managers and associates. Managers need a special app setup, like access to performance reports. Associate workers need a less special setup.

How to configure:

1. Creating New App Configuration
    
    1. In CMS, go to **Apps**.
    2. Select the **+** to create an app configuration.
    3. Select the app configuration type and select **Next** in the upper right corner.
    4. On the **App Configuration Details** screen, set the logo, fonts, and other related settings to customize the app's look and feel.
    5. iOS supports [many fonts](http://iosfonts.com/) natively. You can type in a font name even if it doesn't appear in the dropdown list. These are license-free fonts available for use.
    6. Select Next. You are directed to the **App Configuration Segment Preferences** screen.
    
    ![The General Settings of the App Config Details screen in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_app_config_details.png)
2. Setting App Configuration Segment Preferences
    1. In the **App Configuration Segment Preferences** screen, set the segmentation preferences. If **Modern POS** is selected as the app configuration type, set preferences at both the associate and manager levels.
    2. Turn on **Is Default** to set this app configuration as the default before associate login. Default app configs are marked with a blue Default label underneath them.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
        
        Note If this is the first app configuration, the flag is turned on by default and unavailable.
    3. Select the device type for **Device Type Segmentation** (iPhone, iPad, or both).
    4. For **Personnel Segmentation**, select the personnel type:
        - **Role**: Multiselect dropdown to specify applicable roles
        - **Store Associate**: Multiselect dropdown to specify applicable users
        - **All**: This app configuration is available to all personnel
    5. For **Location Segmentation**, select the location type:
        - **Store Group**: Enter the store group ID
        - **Store**: Select the store ID
        - **All**: This app configuration is available to all locations
        - ![The Location Segmentation settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_app_config_segment.png)

Learn more about editing and rules of precedence: [App Configs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app.htm&release=264.0.0&type=5 "Customize and manage multiple app configs to tailor the appearance and behavior of POS for different use cases or segments, ensuring each register uses the most appropriate settings for its specific scenario. This flexibility enhances user experience and operational efficiency.")

## Retain Quote ID

What it does: If Retail Cloud is the controller of quotes, merchants can select to keep the same quote ID if editing a quote. If this option is enabled, resumed quotes use the existing quote ID. If it's turned off, a new quote ID is generated each time a resumed quote is saved again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If this setting is enabled, and a resumed quote is saved, the suspended cart won't be listed in the saved cart lookup. However, all changes are updated in the original quote.

How to configure: [CMS Link](https://labs.predictspring.com/user/login)

Turn on **Keep the same Quote ID after the quote is resumed as a cart and then converted back to quote (retainQuoteIdOnResumedCart)**.

![The Retail Quote ID setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_retain_quote.png)

Learn more about creating and managing quotes: [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.")

## Analytics/Reporting

## Tender Reconciliation Report

What it does: Use this report to identify mismatches between order total and total tendered, giving you greater visibility to payment discrepancies

How to access: [CMS Link](https://labs.predictspring.com/user/login)

Key things to know:

- You can tailor your search by transaction type (sale/return), store, order ID, and date range.![Grouping transaction types by date range, transaction type, and order ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_tender_reconciliation_1.png)
- You can group results by **None**, which returns each order on a separate line. Grouping by date returns the sum of the results on one line for the selected date range.![Group results by None in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_tender_reconciliation_2.png)
- If you have the report grouped by **None**, you can drill into tender details of an order you want more info on by selecting **Details** on the far right.![The Tender Details report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_tender_reconciliation_3.png)

Learn more: [Tender Reconciliation Report in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_tender_reconciliation_report.htm&release=264.0.0&type=5 "Identify and investigate these mismatches by accessing detailed information, including transaction details, payment information, and authorization amounts related to each order.")

## Inventory Management

## Delivery Estimate by Zip via SPI

What it does: Ability to get a delivery estimate by ZIP code after the SPI and deeplink for window are configured

![The Delivery Availability wundow in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_delivery_zip_est.png)

How to configure SPI:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Create an integration by selecting **Create**.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**INVENTORY\_BY\_ZIPCODE**".
5. Under **API Endpoint**, provide the URL to get a product's inventory, for example `https://sample/external/endpoint/product/zipcode/getAvailabilityInformation`.
6. Under **Integration Type**, select "**HTTP\_POST**".
7. Under **JSON Headers**, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

How to configure deep link

1. Using the deep link picker, go to **Store Associate > Inventory Availability**.
2. Set the deep link in the layout and save your changes.![The Inventory Availabiloity Deep Link in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_inventory_availability.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_pos\_inventory\_lookup\_inventory\_spis.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_lookup_inventory_spis.htm&language=en_US)

## Inventory Overview via SPI

What it does: Inventory Overview window displays nearby store inventory. You see the product's availability counts for On-Hand, Allocated, Available, In Transit, and On Order.

![The Inventory Overview widget in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_overview_widget.png)

How to configure SPI

1. In CMS, go to **Integrations > Custom Connectors**
2. Create an integration by selecting **Create**.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**GET\_PRODUCT\_INVENTORY\_OVERVIEW**".
5. Under **API Endpoint**, provide the URL to get a product's inventory, for example `https://sample/external/endpoint/to/get/inventory/from/external/system`.
6. Under **Integration Type**, select "**HTTP\_POST**".
7. Under **JSON Headers**, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

How to configure CTA button to open a window on app:

1. Edit ‌PDP layout.
2. Edit or create a cell.
3. On the right toolbar menu, go to **Cell Content > Form Element**.
4. Under **Field Type**, select "**Button**".
5. Under **Button Text**, enter the text you want to show on the PDP button (for example "**Inventory Overview**").
6. Under **Button Action**, select "**Inventory Panel**".
7. Configure the rest of the fields as needed.
8. Set and save your changes.![The Form Element Button setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_config_button_1.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_pos\_inventory\_lookup\_inventory\_spis.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_lookup_inventory_spis.htm&language=en_US)

## Group by Variant Report

What it does: New filter to both CMS and App Inventory Overview Reports, giving you the ability to filter by variant group ID (style/color).

If the report is grouped by variant ID, it displays the inventory for all items within the same variant group, along with their variant group ID.

CMS: [Link](https://labs.predictspring.com/user/login)

![The Variant Report in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_inventory_report.png)

App:

![The Inventory Overview filters in the POS app in an app build before 10.7.1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_app_filters.jpg)

Learn more: [CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_overview.htm&release=264.0.0&type=5 "Use the Point of Sale Inventory Overview report to check product counts across locations and identify inventory."), [App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets.")

## Cycle Count and Adjustments for Serialized Inventory

Point of Sale supports serialized inventory. It has more features to support serialized inventory for cycle counts and adjustments. If serialized inventory is enabled, scanning a serialized number prompts the associate to enter a serial number during a cycle count or inventory adjustment.

![The Scan Serial Number window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_scan_serial.png)

Learn more: [Inventory Management of Serialized Products](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_serialized_products.htm&release=264.0.0&type=5 "Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN).")

## Payments

## Deposits at Line Level

What it does: Point of Sale allows merchants to customize the required deposit percentage on the POS app. Through CMS configuration, rules can be set for regular or outlet store types. Merchants can define a default deposit or specify product-specific requirements using attributes and values. Fulfillment and shipping methods can also be configured to require full payment before checkout instead of a deposit.

Deposit details are displayed on the POS app in the cart, during returns, and if editing an order, and can also be found in TLogs. For credit card or Tap to Pay orders, Point of Sale supports tokenization for Adyen terminals, permitting merchants to use tokenized details for further payments.

Flow highlight:

- If a product added to the cart meets the rules set in the deposit configuration settings, the required deposit is listed under the product details.![The POS app showing a deposit required on purchases.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_deposit_details_1.png)
- To make a deposit, initiate the multitender flow. The required deposit is the sum of the deposits for the products and tax. This deposit value can be edited, but if it's lower than the required amount, an error appears.![The Deposit window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_deposit_details_2.png)
- If using a credit card on an Adyen terminal, a shopper's consent window appears on the app. This is because the app receives tokenized details from the Adyen terminal, requiring consent. If consent is given, the credit card can be used to pay the deposit. After the order is placed, the tokenized details can be found in the TLogs.![The Shopper Consent Required for deposit window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_deposit_details_3.png)

Learn how to configure: [Configure Deposits at Item Level for POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_deposits_item_level_configure.htm&release=264.0.0&type=5 "Customize deposit percentages within the POS app to meet specific business needs. Configure rules in CMS for different store types and define requirements based on product attributes or specify that fulfillment and shipping methods require full payment. Deposit details are clearly displayed in the POS app, including during returns and order edits, ensuring transparency and control over payment options.")

## Check as Tender Type for Non-Receipted Returns

What it does: Ability to accept checks as a tender for nonreceipted returns

How to configure: [CMS Link](https://labs.predictspring.com/user/login)

Update your return policy to permit for checks as a tender type

![No Receipt Returns settings in Retail Coud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_nrr_10_1_1.png)

## New Receipt Tags

## New Tags for Share Payment Link Template

What it does: Added discount total, shipping total, and order total to Share Payment Link Email and Print Template

  
| Description | Print Tag | Email Tag |
| --- | --- | --- |
| Total discount of the transaction | :ps\_o\_discount | {discount} |
| Shipping total of transaction | :ps\_o\_shipping\_charges | {shipping\_total} |
| Order total | :ps\_o\_total | {order\_total} |

Learn more: [Receipt Print and Email Component Tags by Receipt Section](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_by_component.htm&release=264.0.0&type=5 "Understand the print and email tags for the content components of Point of Sale receipts and see the templates they are included in.")

## Other Feature Enhancements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Punchout: Custom Products</td><td class="slds-cell-wrap" style="vertical-align:top;">Expansion of punchout that enables custom products to be passed into POS from a webview</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&amp;release=264.0.0&amp;type=5" title="Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience.">Supporting PunchOut Webpages on POS App</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Avalara Connector: sending total quantity x price for tax calc</td><td class="slds-cell-wrap" style="vertical-align:top;">Enhancement to our Avalara connector for more precise penny rounding</td><td class="slds-cell-wrap" style="vertical-align:top;">N/A</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Managing and Deleting Export Jobs</td><td class="slds-cell-wrap" style="vertical-align:top;">Refresher on managing your export jobs. New functionality to delete inactive jobs.</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_jobs.htm&amp;release=264.0.0&amp;type=5" title="Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.">Configure and Manage Export Jobs</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Void Cart Webhook Reason Codes</td><td class="slds-cell-wrap" style="vertical-align:top;">New system reason codes for automatically voided carts, giving you more visibility into why a cart was voided</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_export_suspend_void_data.htm&amp;language=en_US" target="_blank">https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_export_suspend_void_data.htm&amp;language=en_US</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Product Attributes in Order TLOG</td><td class="slds-cell-wrap" style="vertical-align:top;">Custom string attributes are now included in the order JSON</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&amp;language=en_US" target="_blank">https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_export_tlog.htm&amp;language=en_US</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Customer Default Address</td><td class="slds-cell-wrap" style="vertical-align:top;">Ability to set default address for customer in POS and NetSuite</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&amp;release=264.0.0&amp;type=5" title="Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS.">Integrate NetSuite ERP in CMS</a></td></tr></tbody></table>