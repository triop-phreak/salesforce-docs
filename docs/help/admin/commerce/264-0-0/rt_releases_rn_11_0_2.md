---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1716b6b9ba7a70bc823e03b918fed295dbb18a8d5741d18226f0f41215098772
title: Release notes for Modern POS Version 11.0.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_0_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_0_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52544518920355c6efcb12e32953abe61d97ffbcfd409d8ad350a1f81a2dfd8
description: Release notes for Modern POS Version 11.0.2, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 11.0.2

Release notes for Modern POS Version 11.0.2, including new features, bug fixes, and known issues.

## Overview

This release supersedes all of the previous releases including 11.0.1. The exact release version is 11.0.2 r27263 (SP). This release is identical to 11.0.1 that was published earlier with couple of fix in handling clearance product price when fulfillment is changed and reporting correct offline order start transaction date (highlighted in [bold](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_0_2.htm&release=264.0.0&type=5) below)

## Features

- Report Crashes for Merchant System Monitoring ([Point of Sale API, SPI, and Webhook Specs](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html))
- Support Serialized Products Using Punchout ([Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience."))
- Scanned Designated Items Will Have Option to Navigate to Cart or Product Display Page ([Control Product Window Visibility Based on Product Attributes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_prod_window_visbility.htm&release=264.0.0&type=5 "In the POS app, the product window offers two options, adding the product to the cart and viewing the Product Display Page (PDP). Using the CMS, you can configure whether or not the product window appears when you scan a product. This is based on conditions you set by using the product’s attributes."))
- Loyalty Rewards as Tender ([POS Loyalty Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&release=264.0.0&type=5 "Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."))
- Synchrony Card Token Lookup ([Maintain PCI Compliance with Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_pci_compliance.htm&release=264.0.0&type=5 "Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information."))
- UI Enhancements for Card Payment Terminal Popup

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Cart</strong></p>
              <ul>
                <li><strong>11.0.2</strong> Incorrect clearance price was displayed when fulfillment type
                  was changed on the cart screen</li>

                <li>Shipping charges weren't displayed in the Quote UI</li>

                <li>Void and sale transactions didn't generate distinct transaction IDs</li>

                <li>Two Phase 1 calls were triggered for orders with partial tender payments</li>

                <li>Endless aisle orders were incorrectly marked as 'online' in CMS when TLog
                  shipping address details were missing</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Receipts</strong></p>
              <ul>
                <li>A return on a zero-amount transaction printed on other receipts instead of
                  just the return receipt</li>

                <li>Printed order receipt displayed an incorrect VAT percentage</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Offline</strong></p>
              <ul>
                <li><strong>11.0.2</strong> Fixed issue where <var>transactionStartDate</var> was
                  not set for offline carts</li>

                <li>Refund summary details in TLog displayed an incorrect amount during the
                  offline No Return Receipt (NRR) flow</li>

                <li>Implemented support for maximum day limit in offline mode</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Hardware</strong></p>
              <ul>
                <li>Updated Epson printer connection to use IP address instead of Media Access
                  Control (MAC) address to reduce User Datagram Protocol (UDP) broadcast
                  delay</li>

                <li>Cash drawer logged an Electronic Journal (EJ) event at the start of till
                  creation even if the drawer didn't open successfully</li>

                <li>Till EJ reuse resulted in multiple EJ events being logged</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Crashes</strong></p>
              <ul>
                <li>Crash occurred when users selected a shipping address different from the one
                  set in the cart</li>

                <li>Crash occurred on cart screen when coupon cell was focused</li>

                <li>Addressed a watchdog timer crash that occurred when the app was backgrounded,
                  then foregrounded, and backgrounded again</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Inventory Management</strong></p>
              <ul>
                <li>Item weights weren't prepopulated in the packing dimension picker popup for
                  store-to-store (STS) transfers</li>

                <li>Shipment ID was missing from the API call used to update the STS tracking
                  number</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Miscellaneous</strong></p>
              <ul>
                <li>Applied accessibility fixes across various screens.</li>

                <li>Labels on the right side of the in-store and register sales GMV report were
                  cut off on iPhone devices</li>

                <li>Search filters were missing on iPhone devices</li>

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
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Product Display Page (PDP)</strong></p>
              <ul>
                <li>PDP serial number and preorder product interstitial is incorrectly appended to
                  an existing interstitial on confirmation (#18510156)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Offline</strong></p>
              <ul>
                <li>Scanning an incorrect receipt order number doesn't trigger the NRR flow
                  (#18526616)</li>

                <li>Return method of "check" isn't reflected in the NRR receipt (#18494604)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Cart</strong></p>
              <ul>
                <li>Failed gift card orders incorrectly appear in both the gift card verification
                  and gift card reversal lists on the Pending Orders screen (#18540633)</li>

                <li>Inconsistent remaining balance values appear in interstitials when adding a
                  gift card during multi-tender checkout (#18504645)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>