---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c902f2b1729c64e8912570d5b9df1563769306170881a32d43c3588a8bb9067
title: March Build Summary (10.8.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_8_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1cca04e9baeebb734a7e5c33a87c0c208958ba616f0c58d8189914e0763358
description: Build summary for Modern POS version 10.8.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# March Build Summary (10.8.1)

Build summary for Modern POS version 10.8.1, including what new features and changes it contains.

 
| Feature | Benefit |
| --- | --- |
| **Core Platform** |   |
| [New at no additional cost Shipping Promotion V2](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Adds support for a new version of at no additional cost shipping promotions, storing discount details in the JSON and establishing compatibility with delivery groupings |
| [New Transaction Type for Returns in Edit/Appeasement Scenarios](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Introduces new transaction types in the Electronic Journal to track refunds processed through edits or appeasements for a specified day or date range |
| [Safe Management Override](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Implements a new approval policy allowing authorized users to edit safe management settings |
| [Automated Payment Reversal for Failed Orders](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Allows merchants using Adyen to automate payment reversals for failed orders due to network disruptions or API errors, reducing manual intervention |
| **Discounts** |   |
| [Cumulative Discounts for Multiple Edits or Appeasements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Enhances discount handling by allowing cumulative discounts across multiple edits or appeasements |
| **Inventory Management** |   |
| [Scheduled Inventory Event Daily Export](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Enhances the CMS Inventory Event Export with scheduled export capabilities |
| [Fulfillment, Order Headers, and Customer Details](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) | Improves ROPIS, BOPIS, and BOFIS flows by displaying customer email and phone number if available |
| **Other** | [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_8_1.htm&release=264.0.0&type=5) |

## Core Platform

## New at no additional cost Shipping Promotion V2

What it does: Adds support for a new version of at no additional cost shipping promotions, storing discount details in the JSON and establishing compatibility with delivery groupings.

As of March 2025, Salesforce offers two types of at no additional cost shipping (V1 and V2). Each version has different features. See the table for a comparison.

 
| At no additional cost Shipping V1 | At no additional cost Shipping V2 |
| --- | --- |
| App build prerequisite: 10.7.1 or earlier | App build prerequisite: 10.8.1 or greater |
| Apply a shipping discount for all promotions that qualify for at no additional cost shipping | Apply a shipping discount for all promotions that qualify for at no additional cost shipping |
| Record shipping charges and discounts in TLogs and JSON | Record shipping charges and discounts in TLogs and JSON |
| Print shipping charges on receipts | Compatibility with delivery groupings |
|   | Print shipping charges and discounts on receipts |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important To use V2, update app builds to 10.8.1 or higher. Support remains available for merchants using V1, but use app builds 10.7.1 or lower to successfully apply V1 at no additional cost shipping. Only one type of at no additional cost shipping (V1 or V2) is allowed on the POS app.

How to configure in CMS:

1. In CMS, go to **Promotions > Free Shipping (v10.8.1 and later)**.
2. Configure the promotion by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_create_promotions.htm&release=264.0.0&type=5 "Learn how to configure promotions in Point of Sale CMS, including basic information, promotion configuration, and promotion codes.").![Configure No-cost Shipping in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_promos.png)

Learn more: [No-Cost Shipping Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_no_cost_shipping.htm&release=264.0.0&type=5 "Create promotions in Point of Sale CMS that automatically apply no-cost shipping to eligible orders at checkout on the Point of Sale (POS) app.")

## New Transaction Type for Returns in Edit/Appeasement Scenarios

What it does: Adds new transaction types in the Electronic Journal to track refunds processed through edits or appeasements for a specified day or date range.

For refunds given to a customer after an order has been edited, the transaction will be recorded as "Edit Refund." However, any new items added to the edited order will be recorded as "Edit Sale," which can increase the total balance beyond the original amount.

![The Electronic Journal tracking Appeasements for a specific day.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_edit_appease.png)

How to configure in CMS: No configuration is needed as this is the default behavior.

Learn more: [Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow.")

## Safe Management Override

What it does: Implements a new approval policy, allowing authorized users to edit (add or remove funds) safe management settings. Editing allows funds to be added or removed for safe management.

![The Policy Approval window in the POS app, where the store manager enters their credentials.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_safe_mgmt_policy_approved.png)

How to configure in CMS:

1. In CMS, go to **Store Management > Associates > Approval Policies Configuration**.
2. Select **Create**.
3. Under **Policy Feature**, select "**Edit Safe Management**".
4. Under **Approving Roles**, select the roles allowed to edit the floats in the safe management.
5. Configure the rest of the fields by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&release=264.0.0&type=5 "Control which features and roles in Point of Sale CMS require approval.").
6. Save your changes.

Learn more: [Manage Safe Funds in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_safe_management.htm&release=264.0.0&type=5 "View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day.")

## Automated Payment Reversal for Failed Orders

What it does: Permits merchants using Adyen to automate payment reversals for orders that fail because of network problems or API errors. This reduces the need for manual intervention.

![The Orders Failed window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_failed_orders.png)

How to configure in CMS: No configuration is needed as this is the default behavior.

Learn more: [View Failed Orders Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_failed_orders_report.htm&release=264.0.0&type=5 "View reports of orders that didn’t process in Point of Sale CMS so that users can verify the payments for those orders.")

## Discounts

## Cumulative Discounts for Multiple Edits or Appeasements

What it does: Enhances discount handling by allowing cumulative discounts across multiple edits or appeasements. The app retains the original discount and adds any subsequent adjustments to it. In the example, an initial appeasement applied a $10 discount, which is then refunded to the customer.

![The Item Level Discount window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_appeasements_pos.png)

How to configure in CMS: No configuration is needed as this is the default behavior.

Learn more: [Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow.")

## Inventory Management

## Scheduled Inventory Event Daily Export

What it does: Enhances the CMS Inventory Event Export with scheduled export capabilities

How to configure in CMS:

1. In CMS, go to **Feeds > Export Jobs**.
2. Create or edit an Inventory Event Export by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory_setup.htm&release=264.0.0&type=5 "Create inventory event export jobs in Point of Sale so that you can listen to inventory events.").
3. Turn on **Run on a schedule**. After it’s turned on, the scheduler appears, and you can specify how often to run the export. The only scheduling option is daily. This creates a daily file for each event you select. This file has all the data that was created for that event during the day. If no data is created for a selected event on a given day, an empty file is generated for that event.

![The inventory export scheduler in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_run_on_schedule.png)

Learn more: [Exporting Inventory Events in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP).")

## Fulfillment Order Headers and Customer Details

What it does: Improves Reserve Online, Pick-up In-store (ROPIS), BOPIS (Buy Online, Pickup In-Store), and BOFIS (Buy Online, Fulfill In-Store) flows by displaying customer email and phone number if available.

![The POS app shows the display of the customer phone number and email address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_fulfill_ropis_pos_3.png)

How to configure in CMS: No additional configuration is needed as this is the default behavior.

Learn more:[Use Reserve Online, Pick Up In Store (ROPIS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.") [Manage Buy Online, Pickup In Store (BOPIS) Orders in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bopis.htm&release=264.0.0&type=5 "Configure and process Buy Online, Pickup In Store (BOPIS) orders in the POS app.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Multiple Associate API Bulk Update | Allows merchants to create and update multiple associates in a single API call, improving efficiency and helping manage API request quotas | [Bulk APIs for Creating & Updating Store Associates](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/bulk-apis-for-creating-updating-store-associates.html) |
| Shipping Packages Sort Order | Automatically sorts shipping package configurations alphabetically in both CMS and the POS app | [Configuring & Printing Shipping Labels via Point of Sale SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing.") |
| Edit and Appeasement Flow with Promotions Handling | Enhances the edit and appeasement flows by retaining original promotions and discounts from the original sale. Note, only manual discounts can be applied if editing an order—promotions are not supported. | [Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow.") |