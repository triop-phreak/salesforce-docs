---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4edc0190265b311c97d998aa3cf25032de687fa0431dc025185bb0c04bd9fc84
title: Verifone - Line Item Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_verifone_line_item_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_line_item_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6eedd371b67e6737c45763c068efdd1c10a827e0e8b906efd0ec1ee7fe02e5b
description: Show your Point of Sale customers an overview of their purchase on Verifone payment terminals before they pay. The cart summary displays the number of items, taxes, and the order total on the terminal.
products:
  - Commerce
release: "264"
---
# Verifone - Line Item Display

Show your Point of Sale customers an overview of their purchase on Verifone payment terminals before they pay. The cart summary displays the number of items, taxes, and the order total on the terminal.

## This functionality is available for these terminal models:

- M400

## Prerequisites

- Modern POS App Build: 9.3.1 or above
- Platform Support: iPhone & iPad
- Integration Prerequisites: Verifone terminal must be connected via the Device Manager screen in POS with 1:1 topology while online

## CMS - Configuration & Setup

1. Go to **Integrations > Payment Gateways**.
2. Create or select an existing **VERIFONEPSDK** payment gateway that you've set up earlier.
3. Under **Advanced**, turn on the **Has Cart Summary on Payment Terminal** setting.![The Has Cart Summary on Payment Terminal setting turned on in the Advanced Section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_verifone_line_item_cms.png)

## Terminal Configuration

By default, all terminals have been configured to show the line item screen before proceeding with payment. To turn off this functionality, follow the steps in this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payment_onboarding.htm&release=264.0.0&type=5 "This article goes over the onboarding steps for using the Verifone Payments terminals with Point of Sale.") to access sysMode on the terminal and show the line item display. If the line item display is turned off at the terminal configuration level, the app won't show the line items even though the CMS flag is enabled.

## POS App Flow

After the settings are turned on and the payment terminal is linked via the Device Manager screen, the terminal is ready to show the cart summary.

The cart summary will start appearing on the terminal as soon as you populate the cart. The summary shows the exact state of the current cart, including how many items are in it, how much tax is added, and so on. The terminal refreshes to show the empty screen after the cart is canceled or the transaction is finished.

Example screenshots for the M400 terminal. ![An m400 model Verifone terminal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_line_item_m400.png)

## Known Issues & Issues

Verifone line item display only shows the information of the items and cart totals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105075e153"> </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105075e156">Supported</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105075e159">Not Supported</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e153 ">Items</td>

            <td data-label="Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e156 ">
              <ul>
                <li>Item name</li>

                <li>Quantity</li>

                <li>Total price of item</li>

              </ul>
            </td>

            <td data-label="Not Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e159 ">
              <ul>
                <li>Unit Price</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e153 ">Cart Summary</td>

            <td data-label="Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e156 ">
              <ul>
                <li>Sub-Total</li>

                <li>Taxes</li>

                <li>Order Total</li>

              </ul>
            </td>

            <td data-label="Not Supported" class="slds-cell-wrap" style="vertical-align:top;" headers="d105075e159 ">
              <ul>
                <li>Net Sum Total</li>

                <li>Rewards Total</li>

                <li>Tax Exemption amount</li>

                <li>Refund Fees</li>

                <li>Giftwrap total</li>

                <li>Tax breakup</li>

                <li>Shipping Total</li>

                <li>Item level Discount</li>

                <li>Transaction Discount</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The terminal's display refresh don’t always match the speed of the POS display. A slight delay of one to two seconds can occur due to network connectivity and stability between the terminal and POS.

If the app crashes while the receipt is being displayed, there's no way to reset the screen manually on the terminal (tapping "X" on the terminal won't work).

- App restart automatically pairs with the previously connected terminal. When we establish the connection automatically and start the new cart, the POS resets the terminal screen.

If the Verifone terminal screen is stuck due to network issues or other issues, the fallback solution is to reboot the terminal. This can occur if the line item display doesn't get cleared or if the screen shows "payment successfully captured" but remains stuck. Follow the Troubleshooting > Terminal Reboot section of this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payment_onboarding.htm&release=264.0.0&type=5 "This article goes over the onboarding steps for using the Verifone Payments terminals with Point of Sale.") to know how to reboot the terminal.