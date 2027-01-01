---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2e18c16c2cbeb5642dbe6a63df6fd4b7528f219868e6f45070b6163f1dcb9bf
title: February Build Summary ( 8.8.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_8_8_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2b003d586e537c421ebdfb6f77db6223e22064f2364008fb84cdee204f0232
description: Build summary for Modern POS version 8.8.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# February Build Summary ( 8.8.1)

Build summary for Modern POS version 8.8.1, including what new features and changes it contains.

## Overview of all Features and Changes

 
| Theme | Feature |
| --- | --- |
| Reporting | [PBL reporting](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Reporting | [Date selector for Recon report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Promotions | [Best Price Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Promotions | [Promo Max discount](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Promotions | [Coupon Warning in Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Product Cell | [Product cell configuration with customized (CMS) list of product properties (Except interstitial, Inventory, and BOPIS screens)](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Omni | [SPI for shipping options](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Core POS | [Predictive Cash Tendering](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Core POS | [Quote Deeplink and Search](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Inventory | [Inventory Enhancements: QTYOH adjustment and Cycle Recount Labels](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Gift Cards | [Gift card support for SVS via Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Other Feature Enhancements | [Collection of customer-impacting feature enhancements made to optimize existing functionality](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |
| Bugs | [Collection of customer-impacting bugs addressed in the month](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_8_8_1.htm&release=264.0.0&type=5) |

## Reporting

## Pay By Link

**What it does**: Track and reconcile Pay By Link transactions at the store level or by all stores with our dedicated report.

**Where to access**: [https://labs.salesforce.com.com/cms/pay-by-link-report](https://labs.salesforce.com.com/cms/pay-by-link-report)

![The Pay by Link screen in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_pay_link.png)

**Learn More**: [Point of Sale Pay by Link (PBL) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&release=264.0.0&type=5 "Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals.")

## Date Selector for Recon Report

**What it does**: See past 7 days for in-app sales report. This is a core update with no additional configuration required.

**Where to access**: POS App - Reconciliation Report

![The Data Selector in the POS App Reconciliation Report.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_recon_report.png)

**Learn More**: [Access Reconciliation Report on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_reconciliation_report.htm&release=264.0.0&type=5 "View key fields from from any of the past seven days in the reconciliation report and print it on a receipt printer.")

## Promotions

## Best Price Promotion

**What it does**: Give your customers the best value in the cart when there are multiple promotions configured.

**Example**:

Merchant has two promotions active and applicable to the products in the cart. There is $600 of promotable products in the cart. If Best Price Wins is enabled, promotion #2 will be applied.

- Promotion #1 - Get 15% off
    - Discount: $90.00
    - Total: $510
- Promotion #2 - Spend $500.00, get $100 Off (Best price)
    - Discount: $100.00
    - Total: $500

How to Configure: [https://labs.salesforce.com/cms/server-settings-all-v2?q=bestPriceWins](https://labs.salesforce.com/cms/server-settings-all-v2?q=bestPriceWins)

![The Best Price Promotion setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_best_price.png)

Learn More: [Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app.")

## Promo Max Discount

What it does: Gate the total $ amount of discount applied to an order for a percentage off or BOGO percentage off promotion.

Example:

In the following example, "Buy 3 chairs get a footstool for 50% off - up to $100 savings":

Buying three chairs and a footstool for $100 will save $50.

Buying three chairs and a footstool for $200 will save $100.

Buying three chairs and a footstool for $250 will save $100 because even though the footstool is $125 with 50% off, the max discount was set at $100.

How to Configure: [https://labs.salesforce.com/cms/promotion-v2/create/ORDER\_PERCENT\_OFF](https://labs.salesforce.com/cms/promotion-v2/create/ORDER_PERCENT_OFF)

![The Has Max Discount Per Promotion setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_promo_max.png)

Learn More: [Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app.")

## Coupon Warning in Cart

What it does: Notify the associate when a coupon is valid, applied to the cart but not applicable to the cart yet. If there is a change in the cart (e.g., adding qualifying products), and the promotion does become applicable then it will be automatically applied without having to scan or manually enter it again.

![The POS App with a Coupon Warning in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_coupon_warning.png)

**Learn More**: [Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app.")

## Product Cell

## Customized Product Cell Configuration (Cart, Return, and Order History Only)

What it does: Select and configure the titles and fields displayed and tracked in the Product Cell. You can also add a custom string if you have custom string fields mapped. (Please note changes will only apply to Cart, Return and Order History. Inventory, interstitial and BOPIS/BOFIS screen updates will be in the next release)

How to Configure: [https://labs.salesforce.com.com/cms/server-settings-v2/pos/product](https://labs.salesforce.com/cms/server-settings-v2/pos/product)

![The Product CellAttribute Label Configuration page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cust_prod_cell.png)

Learn More: [Configure Product Display Labels](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5 "Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process.")

## Omni

## SPI for Shipping Options

What it does: Improve Omni Ship to Home orders with our Shipping Options SPI. This SPI shows the shipping cost and delivery times for a third party in a Point of Sale cart summary.

How to Configure: [https://labs.salesforce.com/cms/server-settings-v2/pos/store-fulfillment](https://labs.salesforce.com/cms/server-settings-v2/pos/store-fulfillment) (requires 3rd party software for shipping data)

![The Omni Settings page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_spi_omni.png)

Learn More: [Configuration & Setup in API, SPI, & Webhook Specs](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#configuration--setup)

## Core POS

## Predictive Cash Tendering

What it does: Present cash-tender options for your sales associates to select from when taking cash payments.

- The exact order amount will always be the first option.
- The next multiple of 5 after the exact order amount.
- The next multiple of 10 after the exact order amount.
- The next multiple of 20 after the exact order amount.
- The next multiple of 50 after the exact order amount.

How to Configure: In CMS go to **Apps > All > Modules > Cart and Enable Predictive Cash Tendering**

![The Enable Predictive Cash Tendering setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_pred_cash_cms.png)![The Cash Payment window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_red_cash_pos.png)

Learn More: [Predictive Cash Tendering](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_predictive_cash_tendering.htm&release=264.0.0&type=5 "Point of Sale's Predictive Cash Tendering improves efficiency during the cash tendering process. Enable the feature to allow the POS app calculate up to five predicted cash-tender amounts. Select a predicted cash tender amount or manually enter it in the text field.")

## Quote Search

What it does: Search for a quote in the App by Customer information instead of scrolling through a list of saved carts. (Works for both Point of Sale and Netsuite created quotes. Only available Online.)

How to Configure: Add Quote Lookup as a Deeplink in your hamburger menu or any other layout.

![The Search window in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_quote_search.png)

Learn More: [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process.")

## Inventory

## Quantity On-Hand Adjustment

What it does: Enter quantity changes in inventory management in the App instead of having to choose +/- for each item difference.

![The Inventory Adjustment window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_on_hand_adj.png)

## Cycle Count Recount Tracker

What it does: Cycle count recount function now shows as a label and tracks the number of recounts instead of a static icon in the app cycle count screen.

![The Cycle Count March window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cycle_count_recount.png)

## Gift Cards

## SVS Support via Adyen

What it does: Allow merchants to use SVS gift cards with their Adyen terminal

Learn More: [Gift Cards via Payment Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5 "Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting.")

## Other Feature Enhancements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e594">Title</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e597">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e600">Helpcenter link if applicable</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Fiscalization for Spain</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Further fiscalization support for sequential order tracking for Spain</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_fiscalization_requirements_for_spain.htm&amp;release=264.0.0&amp;type=5" title="Set up Point of Sale CMS to follow Spain's tax rules, including Verifactu and TicketBAI. These tools check how much VAT is being reported and if it's being paid.">Fiscalization Requirements for Spain</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">SFOMS v57 API supported - SFCC 23.1 support</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Salesforce Order Management and Commerce version compatibility.</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_sfoms.htm&amp;release=264.0.0&amp;type=5" title="Discover the steps to configure the Salesforce Order Management System (OMS) in CMS. Point of Sale platform has an inbuilt Salesforce OMS connector. The connector is built on the best practices and collaboration with the Salesforce team.">Salesforce (SF) Order
                  Management System (OMS) Integration Guide</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Synchrony token pass through + cleanup</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Token rotation and optimizations to support refunds with Netsuite via
              Synchrony.</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite_guide.htm&amp;release=264.0.0&amp;type=5" title="Integrate your Point of Sale brand with NetSuite, streamlining data and workflows across platforms. Configuring both NetSuite and your content management system (CMS) ensures a seamless connection. This integration helps to maintain consistent branding and product information, and enables efficient order and inventory management. With connected systems, you reduce manual data entry and improve overall operational efficiency.">NetSuite
                Integration Guide</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Receipt Layout - Line Truncation Property</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Customizable line truncation setting for grid in Receipt Layout</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&amp;release=264.0.0&amp;type=5" title="Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges.">Receipt
                Layouts</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Approval Policies - add search to listing results, improve validation, add unit tests,
              and refactoring</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Usability enhancement to search approval policies</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&amp;release=264.0.0&amp;type=5" title="Control which features and roles in Point of Sale CMS require approval.">CMS Store
                Associate Approval Policies</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Add 4 columns in download promotion csv</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Added fields to Promotion CSV download Discount type+ Percent off / amount off + Can
              be combined with + Promotion rules</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&amp;release=264.0.0&amp;type=5" title="Create promotions and automatically validate those promotions in the Point of Sale (POS) app.">Known promotions
                Issues and Restrictions</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Create Cycle Count - Update "productCategoryList" key to
              "partialCycleCountProductAttributeValueList"</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Partial cycle counts can now also include product attributes (e.g., color)</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_create_cycle_count_in_cms.htm&amp;release=264.0.0&amp;type=5" title="Create cycle counts in CMS to make sure of accurate inventory management.">Create Cycle
                Count in CMS</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Deep Link - Add check gift card balance deep link</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Deeplink for check gift card balance</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&amp;release=264.0.0&amp;type=5" title="Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option.">Gift Cards Support in
                POS</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Cycle Count - Add ability to cancel a cycle count that is in progress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Ability to cancel cycle count in CMS</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&amp;release=264.0.0&amp;type=5" title="Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option.">Gift Cards Support in
                POS</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Clienteling SPI - Update customer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Updates to Clienteling SPI</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html#configuration--setup" target="_blank"><u>Configuration &amp; Setup in API, SPI, &amp;
                  Webhook Specs</u></a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Field Mappings - Revert PS Field Values for Export Order</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Order Export Field Mappings Updated</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_export_orders.htm&amp;release=264.0.0&amp;type=5" title="Review the available field names and descriptions for Point of Sale export order field mappings. Use this information to understand the purpose of each field and how it relates to your exported order data. Knowing the available fields allows you to create effective and accurate export mappings for your retail operations. No fields are required.">Export
                Orders Field Mappings</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Store Settings - Add icon for the Promotion module</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Promotion Module added as menu item in Store Settings</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">ERP Config - Add custom field option: "Location"</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Location as custom field in ERP configuration</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">SFOMS Billing Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Billing Email Address as an available field in order creation payload for
              SFOMS</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Add item promotion title for order history</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Show promotion title in order history</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Fix purchase order start event not working</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Ability to track transfer started</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">Unique id for inv adjustment export file</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Inventory Adjustment Event IDs for tracking</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e594 ">ERP Config - add setting to enable/disable OMS as Master of Record</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e597 ">Can enable OMS as Master of Record for all orders</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e600 "> </td>

          </tr>

        </tbody>
      </table>

Bugs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e904">Title</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e907">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32318e910">Helpcenter link if applicable</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Associates - Fix missing column data: "recently processed order"</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Recently processed order now has data</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Register build report data calibration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Register Version Report Register Count Updates</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Unable to change fulfillment type in editorder mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Bug fix for changing fulfillment type in edit order</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Check # missing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Check number is now populating data</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Merchant Default Enhancement for Roles</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Default roles for newly created merchants</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Incorrect behavior when normal and GC products are in the cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Corrected behavior to not show discount on a gift card</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Reprint receipt issue: SFOMS syncOrder refactor</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Reprint receipt for PayByLink</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Receipt Print Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">Fixed receipt print count</td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "><a href="https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_print.htm&amp;release=264.0.0&amp;type=5" title="Print tags are placeholder strings that dynamically display data in Point of Sale layouts. Add print tags to native or HTML text overlays to display information such as order totals, customer names, or store details. You can also use print tags in certain app-level settings.">Print Tags
                Configuration</a></td>

          </tr>
          <tr class="">
            <td data-label="Title" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e904 ">Quiz - bug fixes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e907 ">
              <p>Bug Fixes for:</p>
              <p>Answers preselected on layout load</p>
              <p>Answers automatically selected/deselected when the quiz is scrolled</p>
              <p style="margin-bottom:0;">Selected/Deselected images mismatch with actual state of answer</p>
            </td>

            <td data-label="Helpcenter link if applicable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32318e910 "> </td>

          </tr>

        </tbody>
      </table>