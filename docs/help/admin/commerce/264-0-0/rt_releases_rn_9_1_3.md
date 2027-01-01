---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 977d6920e71f285bf5866f2cc9f899b7378b557ae6c2d800bbea0ecb2ebd2d09
title: Release notes for Modern POS Version 9.1.3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_1_3.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_1_3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 612bcc4794071fe6b6f7ca11bcd6e959e95e2387182e7215b69a1e8eb16ccf54
description: Release notes for Modern POS Version 9.1.3, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 9.1.3

Release notes for Modern POS Version 9.1.3, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 9.1.3 r25078. The prior production release is [Release notes for Modern POS Version 9.0.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_0_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.0.1, including feature enhancements, bug fixes, and open issues.").

## Limitations

Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.

## Feature Enhancements

- Capture original sale reference number for legacy orders ([Returns & Exchanges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale."))
- Guest suspended cart identification ([Suspend and Resume Carts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_suspend_cart.htm&release=264.0.0&type=5 "The Point of Sale platform supports a feature that allows store associates to save a cart and resume and complete it later. By saving a cart, the totals, discounts, customer information (including shipping/billing addresses), and shipping methods will be put on pause until the associate chooses to resume it."))
- Display finance tender terms and conditions on contract layouts ([Enable Electronic Contracts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_electronic_contracts.htm&release=264.0.0&type=5 "The POS app provides an option to ask customers to sign an electronic contract within the app when they place a layaway order or add finance as a tender. Once the contract is signed, the app generates the PDF of those documents which can be printed from the app."))
- Validate pickup location and fulfillment validation rules on cart submission ([https://help.salesforce.com/s/articleView?id=commerce.rt\_pos\_orders\_process\_validate\_cart\_spi.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_validate_cart_spi.htm&language=en_US))
- Free sample promotions ([Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app."))
- Outlet store channel support ([Outlet Store Support in the POS app](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_outlet_store_support.htm&release=264.0.0&type=5 "Create and manage outlet stores in the Point of Sale (POS) app, providing customers with lower prices and everyday bargains."))
- Showing remaining balance on multi tender screen during tendering ([Configure Multiple Tenders for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app."))
- Associate login report ([Access Associate Login Report in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_associate_login_report.htm&release=264.0.0&type=5 "View a store associate's ID, full name, and last login date and time. Use the report in both Point of Sale CMS and the Point of Sale (POS) app to monitor associate activity. Customize the report by date to view specific timeframes."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174912e157">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Cart</strong></p>
              <ul>
                <li>Unable to checkout with multi tender flow when credit card and gift card are applied in some cases</li>

                <li>Unable to complete cart flow with remote pay by link when device connection appears in the middle of a transaction</li>

                <li>POS cart screen freezes after partially tendering with a gift card</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Order</strong></p>
              <ul>
                <li>Quantity dropdown is showing in the return details page even when item quantity is one</li>

                <li>Fix issue to add/update item level notes</li>

                <li>Fix to send customer profile phone number when shipping address is set in cart.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Receipt</strong></p>
              <ul>
                <li>For no return receipts, the modified price is not updated in the order history screen</li>

                <li>Certain PS tags are localized to the selected print language</li>

                <li>Receipts will be printed in the default receipt language from order confirmation layout.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Crashes</strong></p>
              <ul>
                <li>Crash occurs when the user navigates deep into PDPs through recommendations and returns back</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Scanner</strong></p>
              <ul>
                <li>Epson accessory scan has no response when Epson printer is manually connected</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Clienteling</strong></p>
              <ul>
                <li>Customer search page is loading duplicate when clicking on the customer icon multiple times on the navigation bar</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">UI</strong></p>
              <ul>
                <li>Denomination labels missing from cash calculator pop up</li>

                <li>[iPhone] On the active till page, Register Name, Amount, Till &amp; Status are displayed as dots instead of values</li>

                <li>In purchase &amp; manage gift card pop-up modal, slash is not displayed between month and year</li>

                <li>Store to Store (STS) transfer screen displays different quantities for sending vs. receiving store</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e157 ">
              <p><strong class="uicontrol">Tills</strong></p>
              <ul>
                <li>Getting Error when trying to enter deposit amount when closing store.</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174912e338">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Returns</strong></p>
              <ul>
                <li>In No Receipt Return (NRR) flow, tax details displays negative value for an exchange item on the return details page (#38670)</li>

                <li>In exchange flow, updated returned item quantity still not updated at line item however, cart summary is calculating properly (#40800)</li>

                <li>In NRR flow, when searching product, product ID doesn't change on different variant types (#43694)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Offline</strong></p>
              <ul>
                <li>While the logs are being downloaded, app is killed or sent to background, upon refreshing the app and resuming it, feed does not resume (#42901)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Order</strong></p>
              <ul>
                <li>When an order is placed for a product with price correction, POS app includes the original price in the order information. Currently, the original price is not captured correctly if it is an In-Store order (#43769)</li>

                <li>If placed order when treatEachItemInCartAsSeparateLineItem is disabled/enabled, try to return the order when treatEachItemInCartAsSeparateLineItem is enabled/disabled, UI issue noted on cart &amp; return selected page (#44140)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">UI</strong></p>
              <ul>
                <li>UI issue in Sales Attribute prompt (#39468)</li>

                <li>In NRR flow, bottle deposit &amp; quantity dropdown overlap when user changes quantity on return details screen (#43803)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Inventory</strong></p>
              <ul>
                <li>Inventory adjustments getting an error when trying to close a batch (#42727)</li>

                <li>In Advanced Shipping Notice (ASN) flow, if a reason is already selected for a product then unable to select custom reason (#43459)</li>

                <li>In cycle count flow, counted quantity is replaced (not incremented) when scanning products after resuming paused cycle count batch (#43707)</li>

                <li>Pallet ID status is not showing correctly when ASN with multiple pallets is paused/resumed multiple times (#44273)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Omni</strong></p>
              <ul>
                <li>Return UI checks both items when one is selected for return if items were added as different fulfillment and updated to same fulfillment on Cart (#43508)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Receipt</strong></p>
              <ul>
                <li>Tax PS tag is showing instead of tax value when placing order with TAS product (#43644)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Localization</strong></p>
              <ul>
                <li>Some texts localization were missed in Catalan language which will be fixed in
                  next app release.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d174912e338 ">
              <p><strong class="uicontrol">Gift Card via Adyen Terminal</strong></p>
              <ul>
                <li>Failed gift card issues/load will not revert the original credit card payment. It will be reported in failed order report for manual intervention.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>