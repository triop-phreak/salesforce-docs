---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75bd3928a11d9f9aa4c7f3ed6a22589f5d1e94429c3da63a188e3c3247ac179e
title: Release Notes for Modern POS Version 10.6.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_10_6_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_6_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4691165f26108ebcf7843bab19eb4d56b2ae07a91cac2bab31c801a7db4fb67
description: Release notes for Modern POS Version 10.6.1, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 10.6.1

Release notes for Modern POS Version 10.6.1, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is**10.6.1 r26648**. The prior production release is [Release Notes for Modern POS Version 10.4.1.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_4_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.4.1, including features, bug fixes, and open issues.")

_Please note that this will also release the features that were delivered in [TestFlight 10.5.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_10_5_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 10.5.1, including features, bug fixes, and open issues.")._

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Pay by Link: Support for Deposit ([Pay by Link](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&release=264.0.0&type=5 "Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals."))
- Synchrony Card Present Flow With Finance Tender Support Via Adyen ([Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS."))
- Migration from POS Terminal Management API to Management API ([Adyen Payment Gateway Information](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&release=264.0.0&type=5 "You can configure different payment gateways at the store level, such as store-level settlements, reporting, and currency requirements and integrate Adyen into Point of Sale."))
- Start Returns from Order History\* ([Returns & Exchanges](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale."))
- Send Merchant ID and Region Details to Crashlytics
- Apple iOS 18: Certified iOS 18 (versions 10.6.1 and above). The supported iOS versions are now iOS 16, iOS 17, and iOS 18.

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
                <li>If the "Use this info for all pickup items" toggle is selected in the pickup popup for one item, the pickup info is not updated for all line items.</li>

                <li>When refunds are performed via the "MagStripe" entry method for gift cards, the terminal returns an error: "Reason 214 Declined online."</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI/UX</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>The promotion label in the order details screen overlaps at the bottom when no product configuration is set.</li>

                <li>In offline mode, the additional bottle deposit field value appears as 0 on the line item in the Cart screen when a line item or transaction discount is applied.</li>

                <li>[iPad Mini] The amount and customer name field values overlap on the Suspended Cart screen.</li>

                <li>After connecting the card reader, the terminal ID appears instead of the reader name in the device list (1:N payment topology).</li>

                <li>[iPhone] The product return selection option overlaps with the product image on the return selection screen.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Fixed a layout crash on some screens when rendering text overlays and images.</li>

                <li>When tenders are reset and payments are reversed, "Void" was incorrectly sent as the payment type in payment transaction logs.</li>

                <li>In the BOFIS flow, the incorrect default reason was selected for the unopened item fulfillment reason popup when it was dismissed previously without confirmation.</li>

                <li>Moved image loading to a background queue.</li>

                <li>Improved logging when a Star printer connection fails.</li>

                <li>Prevented online order submission from being blocked when an offline order upload operation is ongoing.</li>

                <li>Fixed localization issues in the till popup for the AT region.</li>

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
                <li>Product cell actions are not updating correctly for add-on items in the Edit Order flow (#50918)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI / UX</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>[iPhone] Long reason text is partially displayed in the price correction popup (#53202)</li>

                <li>Misaligned icons on the Safe Management screen and in the "Add Coupon" section on the Cart screen (#51977)</li>

                <li>[iPhone] The order date is partially displayed on the BOFIS screen (#53200)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Miscellaneous</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>A crash occurs intermittently when adding a coupon if the network call fails (#52703).</li>

                <li>A crash occurs intermittently when connecting the Epson barcode scanner (#52196).</li>

                <li>Incorrect corporate transfer received quantity after selecting "Receive All" (#52959).</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>