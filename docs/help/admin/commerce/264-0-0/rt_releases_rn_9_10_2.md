---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73dae6f45ed443b5ac8ecb478420f2e2d0daffaf4fa94f978fe47a42ae547ad
title: Release Notes for Modern POS Version 9.10.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_10_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_10_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a690970e9176a6f84cba6ce9d97731ae4178047e0135858d4353233be2a888ee
description: Release notes for Modern POS Version 9.10.2, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 9.10.2

Release notes for Modern POS Version 9.10.2, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 9.10.2 r26114. The prior production release is [Release Notes for Modern POS Version 9.10.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_10_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.10.1, including features, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Store group for pricing ([Configuring Store Group Pricing](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_store_group_pricing.htm&release=264.0.0&type=5 "Define groups of stores in Point of Sale CMS that share product prices."))
- Serialized Inventory for Blind Receiving, Store to Store Transfer, Return To Vendor and ASN flow ([Inventory Management of Serialized Products](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_serialized_products.htm&release=264.0.0&type=5 "Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN)."))
- ASN history pagination ([Inventory ASN history](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_asns.htm&release=264.0.0&type=5 "View details of received inventory or start the receiving process from different stores. Access the report in Point of Sale CMS or configure a deep link in the POS app."))
- Cash transaction canceled record in EJ ([Enhancing Financial Integrity: Auditing Tills and Managing Cancelled Cash Transactions](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_till_mgmt.htm&release=264.0.0&type=5 "Check cash amounts in register tills for changes within a day and do audits, avoiding the need for end-of-day till reconciliation."))
- Ability to determine whether to use Wifi IP or Ethernet IP for Adyen ethernet connections ([Hardware Topology Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_topology_setup.htm&release=264.0.0&type=5 "Point of Sale's Printer and Payment Terminal Topology allows you to determine whether the application is paired with a printer or payment terminal one-to-one (1:1) for an extended period of functionality or whether it's one-to-many (1:N) where it is prompted each time to select the device to use."))
- Deprecate Return Order Search Page V2 UI mobile config flag ([Returns and Exchanges](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale."))
- Verifone (GiveX) - Ability to purchase gift card with gift card tender ([Gift Cards Support in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&release=264.0.0&type=5 "Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124002e160">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">Order Management</strong></p>
              <ul>
                <li><var>[9.10.2]</var> Bug fix for Verifone card expiration month and year in Tlogs</li>

                <li>During the exchange of in-store and ship-to-home items, the in-store return line item is being removed from the cart.</li>

                <li>When adding or editing notes for a product in the return flow after the order has been refunded, the total amount refunded shows as zero in the order details page within the order history flow.</li>

                <li>UI issue has been resolved on the order details page when performing a partial return for an order.</li>

                <li>Failed orders are logged when the app is closed in the middle of the pay-by-link flow.</li>

                <li>Order details screen does not display the shipping address when "Order Delivery Grouping" is enabled.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">Offline</strong></p>
              <ul>
                <li>Default associate ID does not appear on the cart product when a saved associate is cleared from the "Select Store Associate Credit" pop-up in offline mode.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">UI/UX</strong></p>
              <ul>
                <li>UI/UX issue where the cash calculator pop-up does not display the last saved value entered by the user fully has been resolved.</li>

                <li>Floating decimal was not consistently positioned all the way to the right when entering an amount in the pop-up.</li>

                <li>In the return details screen for an order, the quantity dropdown arrow is no longer partially hidden when selecting a quantity of 100.</li>

                <li>Chevron icon for "Order Status" and "Date Range" fields in the order lookup filter has been fixed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">Memory improvement and Crash fixes</strong></p>
              <ul>
                <li>Memory performance has been improved, leading to fewer crashes, especially after completing checkout.</li>

                <li>Crash occurred when displaying the login screen has been fixed.</li>

                <li>Another crash during A4 print has been resolved.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">Miscellaneous</strong></p>
              <ul>
                <li>Corrected the display of the till ID in the cart summary section when the till configuration is set to None in the system.</li>

                <li>Ensured the correct month is shown in the associate login report details when selecting a different month from the Calendar screen.</li>

                <li>Added missing CardType and PAN details to TLogs.</li>

                <li>Prevented device discovery from starting in the middle of the auto-login flow.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e160 ">
              <p><strong class="uicontrol">Inventory management</strong></p>
              <ul>
                <li>Resolved an error that occurred when trying to re-open a corporate transfer before shipping in the inventory management system.</li>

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
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124002e324">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Cart</strong></p>
              <ul>
                <li>Customer icon is not cleared from the cart screen after the cart session timeout expires (#49333).</li>

                <li>Store credit is not automatically applied when the flag is enabled (#49456).</li>

                <li>Barcode scanning for gift card tender is not allowed when the cart is frozen (#49155).</li>

                <li>In-store return line item disappears after changing the fulfillment type from ship-to-home to in-store (#49059).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Inventory Management</strong></p>
              <ul>
                <li>"UPC Not Found" interstitial is displayed when an item is scanned for a full cycle count for the first time (#48763).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Order Management</strong></p>
              <ul>
                <li>Incorrect return quantity is shown on the order details screen when the same item is returned in multiple transactions (#48647).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Offline</strong></p>
              <ul>
                <li>Default associate ID does not show when saving the associate interstitial without selecting an associate (#48659).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Hardware</strong></p>
              <ul>
                <li>In a 1:N payment topology, clicking on the gift card operation via deep link from the Hamburger menu without a connected card reader displays loading spinner but is not dismissed (#49454).</li>

                <li>Deleting a non-connected terminal automatically disconnects the connected terminal for Verifone (#49430).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">UI/UX</strong></p>
              <ul>
                <li>Selected day, month, or quarter of the year is not auto-selected when clicking on the year filter in the calendar (#48712).</li>

                <li>Reopening the calendar pop-up automatically selected the custom section if the week filter was previously selected (#49426).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124002e324 ">
              <p><strong class="uicontrol">Miscellaneous</strong></p>
              <ul>
                <li>Crash occurs intermittently when connecting and disconnecting an Epson printer via USB-connected Zebra scanner (#49311, #49143).</li>

                <li>Crash occurs when showing the Thank You screen (#48229).</li>

                <li>TransactionId gets reset at times upon reopening the app (#49077).</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>