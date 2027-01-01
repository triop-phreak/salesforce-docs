---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb27bd61bd0aa976854f24b9cf3290e2d2618e4f6f292a35e62a8d9ae52eaea3
title: Release Notes for Modern POS Version 10.8.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_8_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_8_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ea7ec56ce0f0f48a11482530fef214309985493c1061f2487d62024b1a5c6d3
description: Release notes for Modern POS Version 10.8.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.8.1

Release notes for Modern POS Version 10.8.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is**10.8.1 r26969**. The prior production release is [Release Notes for Modern POS Version 10.7.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_7_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.7.1, including features, bug fixes, and open issues.")

## Features

- New Free Shipping Promotion V2 ([No-Cost Shipping Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_no_cost_shipping.htm&release=264.0.0&type=5 "Create promotions in Point of Sale CMS that automatically apply no-cost shipping to eligible orders at checkout on the Point of Sale (POS) app."))
- New Transaction Type for Returns in Edit/Appeasement Scenarios ([Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow."))
- Safe Management Override ([Safe Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_safe_management.htm&release=264.0.0&type=5 "View safe funds within a store, check the safe balance at any time, and create a suggested bank deposit each day."))
- Schedule Inventory Event Daily Export ([Exporting Inventory Events in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP)."))
- Edit and Appeasement Flow with Promotions Handling ([Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow."))
- Enhanced Adyen Support for Valuelink Gift Card Refunds ([Gift Cards via Payment Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5 "Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting."))
- Cumulative Discounts for Multiple Edits or Appeasements ([Configuring Appeasements on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_appeasements_overview.htm&release=264.0.0&type=5 "Store associates can provide a partial refund to provide appeasement to the customer at the item or order-level (for any reason, for example such as a price match, delayed shipment, damaged item, poor customer experience, or overcharge). If appeasements are enabled and configured in Point of Sale CMS, associates can modify an order via Order History on the POS app and start the appeasement flow."))
- Fulfillment Order Headers and Customer Details ([ROPIS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase."), [BOPIS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bopis.htm&release=264.0.0&type=5 "Configure and process Buy Online, Pickup In Store (BOPIS) orders in the POS app."), [BOFIS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bofis.htm&release=264.0.0&type=5 "Process Buy Online, Fulfill In Store (BOFIS) orders in the POS app. Store associates pack, ship, and manage orders fulfilled from the store."))
- Multiple Associate API Bulk Update
- Shipping Packages Sort Order ([Configuring & Printing Shipping Labels via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing."))
- Automated Payment Reversal for Failed Orders ([Payment Error Handling](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_error_handling.htm&release=264.0.0&type=5 "An order failure with unknown payment statuses is critical. Point of Sale made enhancements addressing this issue by adding additional parameters and descriptive order statuses in the CMS reporting. Additionally, there is the abort option in the app's user interface to mark the payment status as unknown in case of communication failures between the app and the terminal. This enables you to verify and reconcile the transaction later depending on the order status in the CMS failed order report."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Display the customized price on the cart screen for add-ons from the Punchout flow.</li>

                <li>Display the customized image on the cart screen for custom products from the Punchout flow.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Payments</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Perform a reversal of Adyen credit card payments when order submission fails and reversePaymentsFailedOrders is enabled.</li>

                <li>Added error message to block users from proceeding with selecting credit card refund tender while Tap to Pay is active.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Gift Cards</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Ensured proper Adyen merchant reference ID is sent for gift card refund and cash-out operations.</li>

                <li>Fixed issue with camera scanning of gift card ID in multi-tendering screen when cash rounding is enabled.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Crashes</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Addressed crashes related to barcode scanning using the device camera.</li>

                <li>Resolved crash when tapping the refresh button in the 1:N printer selection popup with an Epson printer and Epson accessory scanner configured.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed order lookup by month and quarter date filters in the no-receipt return flow.</li>

                <li>Resolved issue where the sign-up screen remained in the navigation stack after a successful customer sign-up.</li>

                <li>Optimized API response handling to enhance UI responsiveness.</li>

                <li>Restored accessibility identifier for the error message popup to support automation testing.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Open Issues

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Refunds</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Refund policy approval popup displayed without selecting the associate's role on first launch (#53801).</li>

                <li>"Return Qty" text in the product cancellation reason type button is misaligned on the cancel page for BOFIS orders on iPhone SE (#53577).</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>