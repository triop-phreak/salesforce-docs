---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88d59b6639f6fb4fa722b59b9cdc6f575cce60b4b1decb6a86fae1f010799471
title: Data Expressions for Commerce Cart Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_components_expressions_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11afc60bef6fb210309b4a060b02c78905277e8af7b045704c091d0a8a250e33
description: Use these data expressions in any component on the cart page.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Data Expressions for Commerce Cart Components

Use these data expressions in any component on the cart page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68734e65">Data</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68734e68">Expression</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68734e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Account ID</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.accountId} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">ID of the cart account.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Cart ID </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.cartId} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">ID of the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Cart Items</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Items}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Collection of cart item results. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Cart Name</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.name} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Name of the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Cart Status</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.status} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">
              <p>Status of the cart. Values are: </p>
              <ul>
                <li>Active</li>

                <li>Checkout</li>

                <li>Closed</li>

                <li>PendingDelete</li>

                <li>Processing</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Cart Type</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.type} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Type of cart. Value is Cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Charges </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.chargeAmount} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total amount for shipping and other charges in the currency of the cart.
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Contains Subscriptions</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.containsSubscription}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Cart contains items with subscriptions.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Currency ISO Code</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.currencyIsoCode} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Three-letter ISO 4217 currency code associated with the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Grand Total</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.grandTotal} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Grand total amount, including shipping and tax, for items in the cart, in the
              currency of the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Original Total</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.listPrice} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total list price for the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Product Count</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.totalProductCount}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total count of items in the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Promotions Total </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.promotionalAdjustmentAmount} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total amount of promotion adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Store ID</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.webstoreid} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">ID of the cart’s web store.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Subscription Product Count</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.totalSubscriptionProductCount}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Number of cart items that contain subscriptions.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Subtotal </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.productAmount} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total amount, including discounts, but excluding shipping and tax, for product
              items in the cart. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Subtotal With Promotions</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.productAmountAfterAdjustments} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total product amount, including promotions. </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Tax Total</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Totals.taxAmount} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total tax amount for the cart, including tax on shipping, if
              applicable.</td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Tax Type</td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.taxType} </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">
              <p>Tax type of the cart. Values are: </p>
              <ul>
                <li>Gross</li>

                <li>Net</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e65 ">Unique Product Count </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e68 ">{!Cart.Details.uniqueProductCount}</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68734e71 ">Total count of unique items, or SKUs, in the cart. </td>

          </tr>
        </tbody>
      </table>