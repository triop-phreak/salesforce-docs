---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db61714895f5e0c940ef93afe01d0703dcb796ca704739d5ed46302f5d336e07
title: Release Notes for Modern POS Version 11.5.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_5_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_5_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0d791dc4f319cae076044b9ebb36eca67020dbcadccad2508ae672534c786b
description: Release notes for Modern POS Version 11.5.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.5.1

Release notes for Modern POS Version 11.5.1, including new features, bug fixes, and known issues.

## Features

- Clarify Savings Information for Shoppers on Receipts([Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag."))
- Send Quotes from Your Own Email System ([Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172146e68">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172146e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e68 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e71 ">
              <ul>
                <li>Prevented void cart Electronic Journal logs during customer switch when the current
                  cart is empty.</li>

                <li>Fixed incorrect shipping error shown for “Ship to Store” orders.</li>

                <li>Corrected offline handling of free shipping promotion combination type.</li>

                <li>Fixed failed order reason for orders caused by backend server failure.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e68 ">iOS 26</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e71 ">
              <ul>
                <li>Fixed text field behavior with “Search As You Type” enabled for customer lookups.</li>

                <li>Fixed finance contract PDF rendering black boxes.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e68 ">Gift Cards</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e71 ">
              <ul>
                <li>Fixed display logic for gift card entry buttons after 1:N reader selection.
                </li>

                <li>Updated French translations for gift card entry buttons.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e68 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e71 ">
              <ul>
                <li>Fixed scanned quantity display issue in Advanced Shipping Notice reason modal.
                </li>

                <li>Fixed unexpected behavior for multiple button selections in the calendar view.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Open Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172146e177">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d172146e180">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e177 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d172146e180 ">
              <ul>
                <li>Error popup is not shown when an invalid order is searched while NRR is disabled (#19869996).
                </li>

                <li>Return change calculation on mixed cart orders when acceptCashForOnlineOrders is disabled (#19797241).
                </li>

                <li>Previous order data intermittently persists when the next void cart call is made (#19812997).
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>