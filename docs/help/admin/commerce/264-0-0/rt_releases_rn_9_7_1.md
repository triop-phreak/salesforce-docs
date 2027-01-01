---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecfc2ec422fe3cd4a1482d8308b632971eb611da821723842994766c2c00d562
title: Release Notes for Modern POS Version 9.7.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_7_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_7_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3e343497d5199b760fef0428e30799098bf0e75ab9857a47148debfdcd5c1d9
description: Release notes for Modern POS Version 9.7.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 9.7.1

Release notes for Modern POS Version 9.7.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 9.7.1 25816. The prior production release is [Release Notes for Modern POS Version 9.6.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_6_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.6.1, including feature enhancements, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- **Note:** In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Customer Loyalty Phase 1 ([POS Loyalty Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&release=264.0.0&type=5 "Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart."))
- SPI Extensibility for Shipping Aggregators - BOFIS ([Printing Shipping Labels SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing."))
- Adding and Rescan Items to an ASN Receiving ([ASN Receiving](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_asn.htm&release=264.0.0&type=5 "The Advanced Shipping Notice (ASN) feed provides specifications for inbound shipping notices in Point of Sale. Warehouse shipping information is sent to receiving clerks before merchandise arrives at the store. Receiving clerks use ASN to verify delivered merchandise by scanning barcodes, labels, pallets, cartons, or UPC tags. Once received, the merchandise is added to the on-hand item list."))
- Search Capability to Add Items to Cycle Count, Store to Store Transfers and Return to Vendor Flow ([Perform Cycle Count as an Associate](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_perform_cycle_count_as_associate.htm&release=264.0.0&type=5 "As an associate, you can create and use batches to perform cycle counts for store inventory in Point of Sale CMS.")) ([Store to Store Transfers](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.")) ( [Return to Vendor](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse."))
- Miscellaneous Tender UI Enhancement for Payment Type Options ([Configure Multiple Tenders for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app."))
- Toggle for Offline Switch and Configurable Network Timeout ([POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online."))
- PS Print Receipt Tags for Attributed Associate on Line item and Order Level ([Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag."))
- Support Tap to Pay in Multi-tender flow and Ability to Switch to Terminal on POS ([Tap to Pay Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tap_to_pay_overview.htm&release=264.0.0&type=5 "Accept contactless payments directly on an iPhone using the Point of Sale (POS) app."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87754e184">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e184 ">
              <p><strong class="uicontrol">Order Management</strong></p>
              <ul>
                <li>Credit card search not available in the Order History and Return &amp; Exchange screens when the default card reader selection is Verifone</li>

                <li>Printer error displayed when an order is placed with a card payment followed by a cash payment and cash rounding is enabled</li>

                <li>Default logged-in store associate ID is missing on print receipt in offline mode for line items when no sales associate was selected</li>

                <li>Cancel card timeout pop-up does not automatically proceed when timer reaches 0 during a card payment</li>

                <li>Default print count is set to 0 when printing receipts in offline mode</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e184 ">
              <p><strong class="uicontrol">Crashes</strong></p>
              <ul>
                <li>When activating or loading multiple gift cards to cart</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e184 ">
              <p><strong class="uicontrol">Localization</strong></p>
              <ul>
                <li>Incorrect cycle count translation fixes in the French language</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e184 ">
              <p><strong class="uicontrol">UI/UX</strong></p>
              <ul>
                <li>Quantity dropdown is missing on the Return Details screen when a line item has more than one quantity</li>

                <li>Form button disappears when the same product with different sizes is added to the cart</li>

                <li>On the cart screen, the product form and store associate pop-up overlap when clicked simultaneously</li>

                <li>Add accessibility attributes for the picker view, stack view, search bar, text field, button, and text view</li>

                <li>On the iPhone, shipping address not fully visible on the order details screen</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e184 ">
              <p><strong class="uicontrol">Miscellaneous</strong></p>
              <ul>
                <li>Register selection popup not displayed when logging into the app</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87754e313">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Returns</strong></p>
              <ul>
                <li>When changing the return item quantity, quantity not updated in line item but cart summary is calculating properly (#40800)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Offline</strong></p>
              <ul>
                <li>For offline reconciles, Paid In and Paid Out entries are missing in Electronic Journal (#47429)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Order Management</strong></p>
              <ul>
                <li>Phone number is missing in address section for Ship to Home From Current Store orders when "Enable Order Delivery Grouping" is active (#47787)</li>

                <li>When trying to redeem gift card with invalid gift card number, amount is still reduced (#47884)</li>

                <li>Settlement occurred twice when placing order with finance tender and tapping "Accept" CTA multiple times (#47122)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">UI/UX</strong></p>
              <ul>
                <li>On the iPhone, padding issue notes in section where fulfillment group title is shown on Cart screen (#47790)</li>

                <li>On the iPhone, shipping method not fully shown on Order Details screen (#47789)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Cash Management</strong></p>
              <ul>
                <li>While confirming adjustment amount, able to change reason in Safe Management flow (#47455)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Inventory Management</strong></p>
              <ul>
                <li>Error message popup displays when case pack ID is scanned through camera for Store to Store transfer flows but works as expected with external hardware scan (#47883)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d87754e313 ">
              <p><strong class="uicontrol">Miscellaneous</strong></p>
              <ul>
                <li>Unable to handle barcode scans prior to entering POS app (#47759)</li>

                <li>Crash in Socket scan (#43742)</li>

                <li>Crash in cycle count flow in slow network (#46816)</li>

                <li>Crash may result in loading image in slow network (#45449)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>