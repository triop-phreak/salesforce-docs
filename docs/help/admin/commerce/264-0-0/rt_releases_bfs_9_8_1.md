---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a73e662bcf0cf78255cab90f870e34d978915738968b0b439ee553c60b975421
title: February Build Summary (9.8.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_9_8_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f89f41d2f48db7d914e315fae0a4fc5c8f5ae62aacb97d378f0295db0cede526
description: Build summary for Modern POS version 9.8.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# February Build Summary (9.8.1)

Build summary for Modern POS version 9.8.1, including what new features and changes it contains

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| SPI | [Configuring & Printing Shipping Labels via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | New SPI allows integration with third party shipping services to select and print shipping labels from fulfillment flows (BOFIS, Store-to-Store transfers, and Return to vendor). Preconfigured boxes and item weights can be added to CMS to speed flow of store operations. |
| SPI | [Supporting Loyalty Across the Customer Experience with Salesforce’s SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | Shopper rewards can be redeemed through the POS. New enhancements provide tags for printing loyalty rewards on receipts and having loyalty rewards tracked in Electronic Journal (EJ). |
| Inventory Management | [Bulk Adding Inventory to Store to Store Transfers](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | Ability to enter item quantity rather than scanning individually for a Store to Store transfer. |
| Webhook | [Suspended Cart Data via Webhook](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | Webhook provides real-time export of suspended carts for use in external audit systems. |
| EJ/tlog/JSON | [EJ Save and Share Reports in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | Ability to save EJ filters as reports for regular review—can select to share access or keep private. |
| Receipts | [PS email and Print Receipt Tags for Attributed Associate (Line and Order)](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | New receipts tags permit you to show the associate number and name of the attributed associate on the sale. |
| Core Platform | [Orders as a Separate Permission Option for CMS Roles](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | More granular control to separate CMS user permissions between order reports vs other analytic reports (previously it was all or none) |
| Core Platform | [Offline Register Logs](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) | Access logs for offline events to view details such as the reason for going offline and a descriptive explanation. |
| Other | [Other Feature Enhancements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_8_1.htm&release=264.0.0&type=5) |   |

## SPI

## Configuring & Printing Shipping Labels via SPI

What it does: Integration with shipping services provides item weights and box dimensions for online, BOFIS, Store to Store transfers, and Return to Vendor transfers. Further enhanced capability to print labels right from POS and to create multiple boxes as needed during the packing process.

Generating a shipment label with box dimensions:

1. Tap the **Store Fulfill Orders Ready to Ship deep link** to ship ready orders.![The drrp link that allows you to start generating a label.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_bofie_generate_label.png)
2. Locate the order and tap **Ship** to the right of it. On the shipping screen, the number of boxes are shown on the list of ready-to-ship orders. Hit **Generate Label** to start the shipping label flow.![The Ship button next to the order in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_bofis_ship.png)
3. You see predefined weights and dimensions if dynamically obtained from your feeds. Alternatively, you can enter your own.![Select and configure the shipping box information in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_boxes.png)
4. Tap **Done** and the next screen permits you to select a shipping option.![A window in the POS app where you select shipping options for an order and select Confirm.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_shipping_options.png)
5. Select **Confirm** and you can print the shipment label.

Learn how to configure end-to-end: [Configuring & Printing Shipping Labels via Point of Sale SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing.")

## Supporting Loyalty Across the Customer Experience with Salesforce’s SPI

Point of Sale has added a new system to its loyalty rewards system. This system prints the loyalty points that customers have redeemed on their receipts, so they can see them right away. New print and email tags provide more visibility of discount rewards on receipts. Additionally, loyalty transactions are now recorded in the Electronic Journal and Reconciliation Report, streamlining tracking.

![Available Rewards in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_clienteling_coupons_app.png)

Learn how to configure end-to-end: [Point of Sale Loyalty SPIs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_spis.htm&release=264.0.0&type=5 "Use Point of Sale's SPI to connect your loyalty program to the POS app. Make it easier to find loyalty customers and show rewards.")

## Inventory Management

## Bulk Adding Inventory to Store to Store Transfers

What it does: Ability to enter item quantity rather than scanning individually for a Store to Store transfer if bulk scanning is enabled in CMS.

![A window in the POS app that prompts you to confirm the quantity of an item to add to the STS transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_add_quantity_xfer.png)

How to configure:

1. In CMS, go to **Store Management > Store Settings > OMS**.
2. Expand **Advanced**.
3. Turn on **Enable Bulk Receiving of Items**.

![Store Settings for bulk item reception in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_bulk_receive_settings.png)

Learn more: [Manage Store to Store Inventory Transfers in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.")

## EJ/TLog/JSON

## Suspended Cart Data via Webhook

What it does: Measure and track suspended carts in downstream systems in real time if integrated with Salesforce’s webhook APIs.

How to configure:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**Webhook**".
4. Under **Endpoint Name**, select "**SUSPEND\_CART**".
5. Configure the rest of the fields and save your changes.

![The CMS shows settings for a webhook to export data for suspended cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_export_suspend_void_data_suspend_webhook_settings.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_pos\_orders\_process\_export\_suspend\_void\_data.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_export_suspend_void_data.htm&language=en_US)

## EJ Save & Share Reports in CMS

What it does: Expanded ability to save EJ filters as reports and add them to public saved lists for quicker access to standard queries,

![The Save Report Window for an Electronic Journal Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_reports_save_ej_report.png)

Learn how to generate EJ reports: [Viewing & Generating Electronic Journal (EJ) Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_view_generate_ej_reports.htm&release=264.0.0&type=5 "Provide digital records of Point of Sale sales transactions and order details to help merchants track sales and manage inventory. Generate reports by configuring stores, date, time, and time zone to view the data.")

Learn how to save reports: [Saving and Sharing Electronic Journal Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_saving_sharing_ej_reports.htm&release=264.0.0&type=5 "Track and document sales transactions in Point of Sale CMS. Include details such as the date, customer information, item description, quantity sold, and the corresponding financial amounts.")

## Receipts

## PS Email and Print Receipt Tags for Attributed Associate

What it does: New receipts tags that permit you to show the associate number and name the original sale belonged to.

List of print receipt tags: [Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.")

List of email receipt tags: [Configure Email Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&release=264.0.0&type=5 "Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.")

## Core Platform

## Orders as a Separate Permission Option for CMS Roles

What it does: Provide greater security and visibility to reporting with the ability to assign reporting access to a CMS user role.

How to configure:

1. In CMS, go to **Advanced > User Management > Roles**.
2. Select the **Plus icon** to create a custom role.
3. Give the role a name and define its permissions.
4. Save your changes.

Learn more: [CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")

## Offline Register Logs

What it does: Ability to access logs for offline events to view details such as the reason for going offline and a descriptive explanation.

How to access:

1. In CMS, go to **Reporting and Analytics > Offline Register Logs**
2. Select **store**, **date range**, and **register ID**

Learn more: [View Offline Register Logs in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_offline_register_logs.htm&release=264.0.0&type=5 "Access vital information about network connectivity mode changes in the the Point of Sale (POS) app. See the time that the offline or online switch happens, what the reason for the offline switch is, and any additional details of the offline switch.")

## Enhanced Speech Recognition

What it does: We partnered with a customer to seed our voice search model with brand-specific terminology so that it can be recognized in a voice search. Reach out to your CSM if you're interested in further using voice search and customizing our model to your needs as part of our beta development of this feature.

Learn more about speech recognition: [Configure Speech Recognition (Beta) in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_speech_recognition_beta.htm&release=264.0.0&type=5 "Turn on speech recognition in the POS app to streamline workflows. With voice commands, users can efficiently access features, turning on hands-free operation, and enhancing accessibility. Configure custom voice commands and deep links in CMS to tailor the experience for different languages and actions within the app.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Handling Online Payment Restrictions During Intermittent Network Failures | Handling ‌scenarios if the POS system is online but operating in Adyen's Store-and-Forward (SAF) mode, and a payment confirmation from Adyen is pending. Now, during return transactions, if the payment status remains unverified, the system prevents the return from proceeding. Users will be notified with the error message, "Payment is still processing for this order, return can't be initialized". | [Payment Error Handling](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_error_handling.htm&release=264.0.0&type=5 "An order failure with unknown payment statuses is critical. Point of Sale made enhancements addressing this issue by adding additional parameters and descriptive order statuses in the CMS reporting. Additionally, there is the abort option in the app's user interface to mark the payment status as unknown in case of communication failures between the app and the terminal. This enables you to verify and reconcile the transaction later depending on the order status in the CMS failed order report.") |
| Date Format on Email Receipts | Date and time displayed in the date format and language of the store's location. | [Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.") |
| Enhance monitoring to include Advanced Shipping Notice (ASN) feed | ASN as new event type in feed monitoring so you can track failures and performance | [Configure Advanced Shipping Notice (ASN) Receiving](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&release=264.0.0&type=5 "Set up accurate inventory receiving, check merchandise against prearrival notifications, and set reason codes for inventory mismatches in Point of Sale.") |
| JSON and XML Parity | Introduction of new fields to both JSON and XML to bring to parity | N/A |
| Deposit requirements update | Deposits for orders now enforce full payment for items carried out of the store (cash and carry) and show a warning if the deposit is less than 25%. | [Support Layaways & Deposits in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_laway_deposit.htm&release=264.0.0&type=5 "POS app supports partial payments/deposits while creating an order. An order is eligible for partial payments if it has online items. Partial payments can be done in two ways in the POS app: creating a layaway order and adding a deposit amount to an order. Only online orders define Layaway orders, while deposits can be a mix of in-store and online orders. The deposit must be more than the total of items in-store. If the deposit is less than 25% of the total for online purchases, a warning is shown.") |