---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7d55f213e4492d7ad5be208eff7a7ec8e22e6f9ad992f64bb16b72fd944d43
title: Release Notes for Modern POS Version 10.0.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_0_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_0_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2924113b366ba883ea5b1fab1dff71fd3ca6e1e807da4b3f88cfd2e6ce2ead6b
description: Release notes for Modern POS Version 10.0.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.0.1

Release notes for Modern POS Version 10.0.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is **10.0.1 r26199**. The prior production release is [Release Notes for Modern POS Version 9.10.2](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_10_2.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.10.2, including features, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- PunchOut - Phase 1 ([Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience."))
- Cloning Special Order Product Form ([Copy Special Forms on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_form_copy.htm&release=264.0.0&type=5 "Add a copy button to your custom order layout in the POS app to quickly duplicate forms. Tapping the button creates a new form with all original input values, which can be edited and is automatically added to the cart. This feature streamlines order management for store associates, especially for similar items."))
- Verifone Pay by Link ([Pay by link](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&release=264.0.0&type=5 "Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals."))
- Support New Star Printer Model - TSP143IVUE (l[Certify Legacy Hardware for POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_legacy.htm&release=264.0.0&type=5 "To use legacy hardware from one of the supported manufacturers with the Point of Sale POS app, self-certify printers, scanners, cash drawers, and card reader terminals."))
- Tipping on Return Flow ([Support Tipping on Adyen Terminals](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tipping_adyen_terminals.htm&release=264.0.0&type=5 "Allow customers to provide tips during checkout using Adyen terminals in the Retail Cloud Point of Sale (POS) app, which enhances the payment experience."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Order Management</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Switching app configs retained the order type setting from the previous
                  config</li>

                <li>Incorrect failed order reason was displayed when an Adyen gift card cash-out
                  was attempted with an invalid gift card refund tender</li>

                <li>Customer was still retained on the top navigation bar on the right after the
                  cart session expired</li>

                <li>Transaction ID was reset in the Electronic Journal (EJ) when the app was
                  launched and a login was performed.</li>

                <li>Barcode scanning for gift cards was allowed even when the cart was frozen</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI/UX</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Add On SKU title on the Product Display Page (PDP) layout did not support word
                  wrap</li>

                <li>Title text for the Associate Login report and Sales Attribution report moved
                  to the left when applying a date range filter</li>

                <li>Register with a lengthy name hid the Welcome text at the top of the Welcome
                  register pop-up</li>

                <li>Product cell was cut off at the bottom of the return screen on iPhone</li>

                <li>[iPhone] If pick-up notes were entered on the Buy Online, Pickup In-Store
                  (BOPIS) pick-up order screen, the keyboard could not be closed</li>

                <li>[iPhone] Socket scanner instruction text was partially displayed on the Device
                  Manager screen</li>

                <li>In a 1:N payment topology, clicking on the gift card operation via deep link
                  from the hamburger menu without a connected card reader displayed a loading
                  spinner that was not dismissed</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Memory Improvement &amp; Crash fixes</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Crash occurred when displaying cell frames of the layout</li>

                <li>Crashed occurred when zooming in on full-screen PDP images</li>

                <li>Crashed occurred when selecting a cell on the Associate Login or Associate
                  Attribution report screens</li>

                <li>Crashed occurred when there was a connection timeout on the Epson
                  accessory</li>

                <li>Epson Printer Singleton</li>

                <li>Crashed occurred upon reaching the Thank You screen after an order was
                  submitted</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>When a store associate login had a custom app config token set, the licenses
                  and cart screen displayed a system-level config token which was incorrect</li>

                <li>Log improvements on printer and scanner operations </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Device Management</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>If a terminal is already connected and a non-connected terminal is deleted
                  from the list, the connected terminal gets disconnected automatically.</li>

                <li>Fixed the issue where The printer selection defaults to the same printer every
                  time, not allowing the user to switch the printer to which to print at</li>

                <li>Scanner connected shows empty cell in scanner section when tap to pay is
                  enabled for the register</li>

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
                <li>In-store return line item disappears after changing the fulfillment type from
                  Ship to Home to In-store (#49059)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Hardware</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Receipts print on the previously chosen printer if connected to a different
                  printer after multiple attempts of connecting to different printers and printing
                  (#49640)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI/UX</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Remaining balance label on the multi-tender screen is cut off when cash
                  rounding is enabled and applied (#49969)</li>

                <li>Wrong validation message is shown at the top when "Add to Cart" is clicked
                  without selecting a size on the PDP screen (#49947)</li>

                <li>Year selected on the date filter screen is incorrect when a different month
                  and quarter filter is chosen (#48712)</li>

                <li>Clienteling screen shows the overlapped UI when app is moved to
                  background/foreground on the screen. (#50783)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Crash occurs intermittently when resetting tender on the mult-tender screen
                  (#49968)</li>

                <li>Crash occurs intermittently when printing A4 for store transfer flows
                  (#49956)</li>

                <li>Crash occurs intermittently when showing images on PDP screen (#44839)</li>

                <li>Crash occurs intermittently during Socket scanner discovery flow (#43742)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>