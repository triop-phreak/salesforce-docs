---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 152daf69185ac24d73b358a0c303f850413c0eff0cb22a67644dec42d7ba735c
title: Release Notes for Modern POS Version 10.7.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_7_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_7_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b3fb17c65252aab36580348d9a7503e99856bf7906c012cb332acca1dd4b0aa
description: Release notes for Modern POS Version 10.7.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.7.1

Release notes for Modern POS Version 10.7.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is**10.7.1 r26688**. The prior production release is [Release Notes for Modern POS Version 10.6.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_4_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.4.1, including features, bug fixes, and open issues.")

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Validate Cart via SPI ([Cart Validation via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_validate_cart_spi.htm&language=en_US))
- Increase Credit Card Refund Flexibility with Customizable Processing Policies ([Configure Point of Sale Refund Processing Policies for Credit Cards](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_refund_processing_policies_for_credit_cards.htm&release=264.0.0&type=5 "Configure your preferred refund processor for credit card orders by order type. You can also support unreferenced refunds in the POS app."))
- Delivery Group Enhancements ([Retrieving Delivery Groups via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_groups.htm&language=en_US))
- Support Product Add-ons with Punchout Webviews ([Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience."))
- Apply Rewards with Synchrony Credit Cards Purchases ([Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS."))
- Export Register Vitals via Webhook ([POS Register & Hardware Vitals](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_register_hardware_vitals.htm&release=264.0.0&type=5 "Monitor the status of individual registers, store connections, and offline readiness using the Point of Sale (POS) Vitals feature."))
- Omit Non-merchandise SKUs from Sales Reports ([Non-Merchandise SKU](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_non_merchandise_sku.htm&release=264.0.0&type=5 "POS enables you to configure non-merchandise SKUs, such as postage stamps and gift certificates, to meet your business needs. You can also configure the checkout rules that apply to these items. Control if these items are discountable or taxable, and set other rules."))
- Simplify CMS Inventory Reporting with Enhanced Filtering and Direct Email Delivery ([Inventory Overview and Bucket Adjustment Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_overview.htm&release=264.0.0&type=5 "Use the Point of Sale Inventory Overview report to check product counts across locations and identify inventory."))
- Streamline Inventory Management with Enhanced Filtering on POS App ([Inventory Overview in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets."))
- Register Till Status Update after Remote Till Reconciliation ([Till Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time."))
- Prevented Multiple Unreferenced Refunds with Improved Refund Process ([Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Inventory</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Resolved issue where selecting "Receive All" set the quantity to 0.</li>

                <li>Fixed toggle state for camera auto-scanning in cycle counts.</li>

                <li>Removed duplicate "Partially Shipped" text from the corporate transfer screen header.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed web punchout triggering when variants are not selected.</li>

                <li>Unified differing product search behavior between Product List Page (PLP) and Inventory modules.</li>

                <li>Addressed gaps where cart sales attribution was not cleared when cart is cleared.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI/UX</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed misaligned icons in till management and cart coupon field.</li>

                <li>Unified signup layout to pre-populate store ID in layout fields with PS tags.</li>

                <li>Removed overlap in product price correction free text field with user-entered text.</li>

                <li>Addressed UI elements where accessibility labels were not properly assigned.</li>

                <li>Fixed UI padding for Buy Online, Fulfill In-Store (BOFIS) shipping landing page to resolve cut-off text.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Peripherals</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed duplicate connect request on app foreground to Epson printer when Epson accessory is configured.</li>

                <li>Prevented (?) character from being printed in reconciliation/sales report receipts.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed bug where remote reconciled tills were not updated on register.</li>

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
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Original sales price not retained while editing order products (#53365)</li>

                <li>Add-on toggle turned off automatically after adding product to cart on Product Display Page (PDP) (#53517)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order history month and quarter date range filter not applied (#53546)</li>

                <li>Report failed tenders when order is partially paid for in multi-tender and POS app is quit (#53309)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>