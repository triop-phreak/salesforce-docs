---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7274bb52049a1b667150848e4f6dd1cd48835e84795062270167f598adf98db
title: Release Notes for Modern POS Version 9.5.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_5_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_5_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed9e49b0a27c34f969140a53659974cd817f38788a4c289124afa7cc60fec4e3
description: Release notes for Modern POS Version 9.5.1, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 9.5.1

Release notes for Modern POS Version 9.5.1, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is **9.5.1 r25616**. The prior production release is [Release Notes for Modern POS Version 9.4.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_4_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.4.1, including feature enhancements, bug fixes, and open issues.").

## Limitations

Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.

## Feature Enhancements

- Forms for Product Sales ([Set Up Product Forms](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_product_forms.htm&release=264.0.0&type=5 "The Point of Sale product forms are designed to link forms with specific products in the POS app, allowing merchants to obtain product-specific details before a sale. Additionally, these forms can be applied to add-on products like insurance and protection plans."))
- Feed Validations ([Tax Rates Feed & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_tax_rates.htm&release=264.0.0&type=5 "Point of Sale has the capability of calculating taxes via its tax engine. This tax engine relies on a tax feed that provides information about various taxes and rates that are applicable to products in different locations. If required, the tax engine can also compute the value-added tax (VAT) components out of a product price that already has VAT built into it for print and reporting purposes."))
- GiveX via Verifone Terminal ([Gift Cards via Payment Terminal](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5 "Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting."))
- Italy Fiscalization Support for Multi-tender Order Refunds ([Fiscalization Requirements for Italy](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_requirements_for_italy.htm&release=264.0.0&type=5 "Set up Epson FP90III RT model printer and configure Point of Sale CMS to gain fiscalization compliance in Italy."))
- Support Search Shipment ID in ASN Report Screen([Advanced Shipping Notice (ASN) Report](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&release=264.0.0&type=5 "Set up accurate inventory receiving, check merchandise against prearrival notifications, and set reason codes for inventory mismatches in Point of Sale."))
- New Till Nouns for Voice Command ([Speech Recognition (Beta)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_speech_recognition_beta.htm&release=264.0.0&type=5 "Turn on speech recognition in the POS app to streamline workflows. With voice commands, users can efficiently access features, turning on hands-free operation, and enhancing accessibility. Configure custom voice commands and deep links in CMS to tailor the experience for different languages and actions within the app."))
- Support Order Search Layout on Order History Screen ([Viewing Order History on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5 "The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow."))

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
                <li>Issue fixed when rapidly scanning 60 products, the app logs out
                  automatically</li>

                <li>Issue fixed when resuming the cart, saved addresses were not appearing in the
                  address list on the Cart screen</li>

                <li>Issue fixed when resuming the quote, there were error messages displayed at
                  times when placing an order</li>

                <li>Issue fixed when cash rounding was enabled in some regions, you cannot place
                  orders with a minimal balance amount</li>

                <li>Issue fixed when using the product search deep link was not working at times
                  on the Cart screen</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Order</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Issue fixed when changing the country and adding a custom-made product to the
                  cart, while the cart contained a "Try at Store" product, resulted in a "Request
                  does not have fulfillment Type" error message for the user</li>

                <li>Issue fixed when the Manual Reconciliation Report in CMS was missing the
                  failed order reason for some failed orders</li>

                <li>Issue fixed when killing the app during the activation of the gift card flow,
                  after syncing a failed order, didn't display the correct data</li>

                <li>Issue fixed when the order created with one address was inconsistent with the
                  address when the order was placed</li>

                <li>Issue fixed when reset tenders action was not called after a gift card payment
                  reversal failure</li>

                <li>Issue fixed when the entered billing address and shipping address was not
                  updated with the same information </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Crashes</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Crash fixed when cart is resumed with large amount of products</li>

                <li>Crash fixed when landing on the Home screen at times</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Localization</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Incorrect inventory translation fixes in the French language</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Inventory Management</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Issue fixed when the correct numbers of order were not retrieved when applying
                  a date from different filters on the Order History screen</li>

                <li>Issue fixed when a small number of completed Advanced Shipping Notice (ASN)
                  shipments were sending double the quantity of received items downstream</li>

                <li>Issue fixed when the ASN "More Options" interstitial was not dismissed after
                  tapping "Pause Receiving"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cash Drawer</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Issue fixed for POS vitals reporting for connected IP cash drawers</li>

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
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Login</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Able to login without register ID after deactivating the register in CMS
                  (#45882)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Cart</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Notes section is showing without gap when added specific items (#46670)</li>

                <li>Return line item is removed while adding Ship to Home fulfillment type
                  exchange item to the cart (#46541) </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Offline</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>In offline mode, when adding different tax class products to the cart, not all
                  the same tax class labels are reflected in the cart summary (#46586)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Order</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>In some cases, the amount charged was less than the order total when adding
                  multiple products to the cart (#46529)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>UI</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Order ID and manual receipt overlapping on the returns screen (#46614)</li>

                <li>App is not displaying "Maximum quantity reached" error message when the line
                  item has reached the maximum quantity for Ship to Home fulfillment type items
                  (#46468)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Misc</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>On the Suspended Cart screen, registers are not updated after changing store
                  ID (#46592)</li>

                <li>In socket auto mode, if the socket toggle is disabled and then enabled, auto
                  scan does not work (#46518)</li>

                <li>In the Electronic Journal (EJ) report, transactions that initiate the No
                  Receipt Return (NRR) flow and are finalized with the purchase of the same item
                  are inaccurately labeled as "No" under the NRR column (#46693)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>