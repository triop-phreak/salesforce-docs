---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8b72031e03f5613d3d8a155751ed9a103732313395b4c8fbc14504852be24bf
title: Release Notes for Modern POS Version 10.9.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_9_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_9_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6d41d960682e3b6e64bd7bd40ceac098a78efcd7f25e9471c2afcfcf17c4851
description: Release notes for Modern POS Version 10.9.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.9.1

Release notes for Modern POS Version 10.9.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is**10.9.1 r27201**. The prior production release is [Release Notes for Modern POS Version 10.8.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_8_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.8.1, including features, bug fixes, and open issues.")

## Features

- Synchrony Account Lookup without card ([Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS."))
- Enhanced Adyen Support for Valuelink Gift Card Refunds ([Gift Card via Payment Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5 "Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting."))
- Search and Scan Features Added to Inventory Overview Report ([Inventory Overview Report](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets."))
- Updated 'Unreserve' and 'Create Cart' Functionalities in Reserve Online, Pickup In-Store (ROPIS) Orders ([ROPIS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase."))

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
                <li>Error handling for cart validation failures.</li>

                <li>Product details were missing on the cart screen for all but the most recently added No Receipt Return (NRR) product when multiple were added via product search.</li>

                <li>"Print Gift Receipt" option was missing from the confirmation screen for negative exchange orders.</li>

                <li>Previously applied "Price Correction" value remained in the product cell after the fulfillment method was changed.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Payments</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order total or deposit balance didn't display correctly on the multi-tender screen when fully paid with loyalty rewards.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Offline</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Products marked as "Requires activation code via External Source<em>s</em>" could not be added to the cart.</li>

                <li>Promotions with product rules configured using custom properties weren't applied correctly.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Crashes</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>App crashed when a scanned product wasn't found during the ROPIS flow.</li>

                <li>App crashed while retrieving offline metadata.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Inventory Management</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>In the Buy Online, Fulfill In-Store (BOFIS) flow, the shipping info interstitial was truncating ounce values.</li>

                <li>In the BOFIS flow, the "Shipped To" field incorrectly displayed the "Purchased By" value when populated via SPI.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Accessibility fixes applied across various screens.</li>

                <li>Moved the close (X) button on WebViews to the top-left corner of the screen.</li>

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
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Inventory Management</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Serial number interstitial isn't shown when adding a product that requires a serial number to a ROPIS order <em>(#54023).</em></li>

                <li>Packing dimensions picker doesn't prepopulate item weights in Store to Store (STS) transfer flows <em>(#53877).</em></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Accessibility Improvements</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Layout</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Terminal input validation error appears for last name on Verifone terminals <em>(#53994).</em></li>

                <li>Password reset layout doesn't load when the user is logged in <em>(#53940).</em></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Product Display Page (PDP)</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Add-on toggle is disabled when adding an add-on product to the cart <em>(#53517).</em></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>