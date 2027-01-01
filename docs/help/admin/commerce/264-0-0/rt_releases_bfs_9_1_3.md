---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ac5dabfb34c52652614b3f8c254c6a0771e840f2a6b53845d24bfce77f3492b
title: June Build Summary (9.1.3)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_9_1_3.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f46098e8fa2f48e00e02a7c774bd50777bc6a3c2cdf777704166d0ed132bbf
description: Build summary for Modern POS version 9.1.3, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# June Build Summary (9.1.3)

Build summary for Modern POS version 9.1.3, including what new features and changes it contains.

## Overview of All Features

| Theme | Feature |
| --- | --- |
| Core Platform | [New Reports in App: Hourly Net Sales and Total Sales, Associate Login, Reconciliation Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Core Platform | [Extended Variant Functions on PDP](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Cart/Checkout | [Guest Suspended Cart identification](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Gift Card | [GC Cash Out Rules](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Inventory Management | [Adjustment Batch Reporting](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Promotion | [Outlet Store Channel Support](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |
| Various Feature Enhancements | [Additional feature enhancements to existing features](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_1_3.htm&release=264.0.0&type=5) |

## Core POS

## New In-App Reports

New deep links permit merchants to access these reports: Total Sales, Hourly Net Sales, Associate Log Ins, and Reconciliation Report

## Configure Access From Hamburger Menu

Add deep link to Hamburger Menu: [https://labs.predictspring.com/cms/layout-settings-list/MENU](https://labs.predictspring.com/cms/layout-settings-list/MENU)

1. Step 1: Add a deep link to a Hamburger Menu![The Set Deep Link option to configure access to an in-app report from a hamburger menu in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_in_app_report_link.png)
2. Step 2: Search for deep link, set, and confirm![The Deep Link where you select a report to connect to the deep link in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_in_app_report_deep_link.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Follow the same steps for any report you want to make available

## Configure Access From Layout

Add a deep link to Layout: [https://labs.predictspring.com/cms/layout/edit](https://labs.predictspring.com/cms/layout/edit)

1. Step 1: Add or create a layout![The Deep Link access selection in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_config_layout_access.png)
2. Step 2: Search for the deep link and set it![The Deep Link where you select a report to connect to the deep link in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_in_app_report_deep_link.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Reconciliation Report isn't available via Layout

## Total Sales Report

What it does: Provides a snapshot of sales metrics for the store and each register. Report accessed in POS show full store-level details as well as each register data only for that store. [Learn more](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5 "Configure and access total and hourly sales reports in the Point of Sale (POS) app.")

![The Total Sales report in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_app_flow_reports.png)

## Hourly Sales

What it does: Provides a snapshot of Net Sales for stores and registers for the current day. [Learn more](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5 "Configure and access total and hourly sales reports in the Point of Sale (POS) app.")

![The Hourly Sales Report in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_hourly_report_pos_app.png)

## Reconciliation Report

What it does: Provides an option to view key fields from the reconciliation report and print it on a receipt printer. App users can view single-day data from any of the past seven days.![The Reconciliation Report showing in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_report_reconcililiation_report_app.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Not all fields are present in this report and full reconciliation can only be done within CMS. A4 printing of the sales report is not supported on the POS app. The Reconciliation Report receipt is not supported for Fiscal printers. [Learn more](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_payment_reconciliation_report.htm&release=264.0.0&type=5 "Confirm the accuracy of financial data and identify inconsistencies among the Retail Cloud order amount, the amount requested to the payment gateway, and the amount collected by a processor.")

## Extended Variant Functions on PDP

What it does: We love this new feature and think you will too. You can now make different versions of your Product Display Page (PDP) based on any product attribute. You can rank them in a certain order of appearance on the PDP by uploading a file or directly in the CMS.

How to configure: [https://labs.predictspring.com/cms/product-variant-config](https://labs.predictspring.com/cms/product-variant-config)

1. Step 1: Configure and change the display priority of the product attributes manually or via a feed
    1. Edit or add a new product attribute by clicking **\+ Add** in the upper right. The product attributes show alphabetically in the POS app regardless of their hierarchy in the CMS configuration.![The Product Variant Configuration section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_add_attribute.png)
    2. Under **Product Attribute**, select an attribute (Currently, the only product fields or attributes that can be set as variants are: **Color**, **Size**, **Custom String 0 to 12**)
    3. Under **PDP Display Name**, enter the name to be displayed in the POS app.
    4. Under **Default Display Order**, select **Set Display Order**, which open a popup allowing you to configure the variant options.![The Sort Variant Order window in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_sort_varient_order.png)
    5. Edit your selected app configuration and select **Save** in the upper right. Repeat this step for all app configurations you want to have the product variants for and whenever you make a change in the configuration. This allows the latest variants to be injected into the app configuration.![The app config edited in the CMS and an example of how the POS app will appear.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_edited_app_config_pos.png)
2. Step 2: Customize the display of the PDP
    1. Create a PDP layout or edit an existing one. For more detailed instructions, refer to [this article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_customizing_product_display_page_pdp.htm&release=264.0.0&type=5 "Configure the Product Display Page (PDP) in the Point of Sale (POS) app to present products effectively and improve the buying process."). Your previously configured variants are visible in the layout.![The Edit OmniPDP Config section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_customize_pdp.png)
    2. To make further customizations, double-click on the variant section to open a window. Here, you can change the display style (for example swatch), swatch type (for example, circle, rectangle). ![The Variants window in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_customize_pdp_2.png).
    3. After you finish customizing, set and publish your changes.
    4. Relaunch your POS app and go to the PDP of any product. The variants that you've configured along with their display order appear.![The POS app showing the variants that you chose.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_single_value_variant.png)
    5. To make a product with only one version easier to see, turn on **Hide Single Value Variant** in **Apps > UI > UI Options**. Turning on this flag automatically displays the single variant on the Product Detail Page (PDP) and hides any nonapplicable variants.

## Cart/Checkout

## Guest Suspended Cart Identification

What it does: Store associates can assign a name to a suspended cart exclusively for guests. However, if a customer is signed in, the cart will be identified using their full name.

How to configure: Follow the steps in the App Saved Cart Flow

[Learn more: Suspend & Resume Carts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_suspend_cart.htm&release=264.0.0&type=5 "The Point of Sale platform supports a feature that allows store associates to save a cart and resume and complete it later. By saving a cart, the totals, discounts, customer information (including shipping/billing addresses), and shipping methods will be put on pause until the associate chooses to resume it.")

![The Name this Saved Cart window in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_suspend_resume_carts.png)

## Gift Cards

## Gift Card Cash-Out Threshold

What it does: Define a cash redemption threshold for gift cards for example if your state has rules and regulations.

How to configure: [https://labs.predictspring.com/cms/gift-card/edit/](https://labs.predictspring.com/cms/gift-card/edit/)

1. Step 1: Go to **Cash Out Configuration** in **Advanced Gift Card Settings**![The Cash Out COnfig option in the Advanced section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cash_out_config.png)
2. Step 2: Enter threshold amount, set, and save![The Default Cash Redemption Threshold setting configured in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cash_out_config_2.png)

[Learn more: Gift Cards Support in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&release=264.0.0&type=5 "Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option.")

## Inventory Management

## Adjustment Batch Reporting

What it does: Summarizes changes made to inventory numbers in specific batches. This helps merchants track and reconcile inventory changes more easily. Additional details (for example product information, reason code, and so on) of a specific batch can be viewed as well.

How to access: [https://labs.predictspring.com/cms/inventory-batches](https://labs.predictspring.com/cms/inventory-batches)

![The Inventory Management Batch section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_adjust_batch_report.png)

For batches with a status of Closed, merchants have the option to manually post it in CMS and this updates all data from the batch accordingly.Posting a batch isn't revocable.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Only CMS User Roles with **Edit** permission for Inventory will be able to post batches.

![The Adjustment Batch Details in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_batch_status_closed.png)

[Learn more: Inventory Adjustment Batch Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_managing_inventory_adjustment_batch.htm&release=264.0.0&type=5 "Adjust inventory counts for your store items in Point of Sale CMS and gain better insights into the adjustments via reports.")

## Promotions

## Outlet Store Channel Support

What it does: It now helps you create and manage outlet stores, and select promotions, return policies, and transfers between stores. Refer to our [Outlet Store Support](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_outlet_store_support.htm&release=264.0.0&type=5 "Create and manage outlet stores in the Point of Sale (POS) app, providing customers with lower prices and everyday bargains.") for all the details.

## Other Feature Enhancements

| Title | Description | Help Center Link |
| --- | --- | --- |
| Show Remaining Tender Balance in Multi-Tender Flow | Optimized UI to show the remaining balance of an order in the payment method capture interstitial | [Configure Multiple Tenders for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app.") |
| Adyen Validation for URL Base | Added validation for Adyen credentials to verify a successful connection. | [Adyen Payment Gateway Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&release=264.0.0&type=5 "You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale.") |
| Fiscalization: Order number for non-receipted returns | Ability to capture the original sale number and process a return for any orders that aren't found in the system. | [Returns & Exchanges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.") |
| Fulfillment restriction check at tender rather than add item | Previously, fulfillment combination rules were governed if adding items to the cart. To provide more capability for cart creation, the rule is executed at the payment step. | [Fulfillment Type Combination Rules](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_fulfillment_type_combination_rules.htm&release=264.0.0&type=5 "Configure fulfillment combination rules in Point of Sale CMS to prevent incompatible order types.") |