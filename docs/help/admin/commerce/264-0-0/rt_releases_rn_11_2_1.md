---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f790f3f398c532b23ea9d6646874c0fd0956df7eb7b56b313060b2bb682b95ea
title: Release Notes for Modern POS Version 11.2.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_2_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_2_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d7796a82972aa9c5e5177426b99d6579722aa632ca3ed48f8008b7b414c01dd
description: Release notes for Modern POS Version 11.2.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.2.1

Release notes for Modern POS Version 11.2.1, including new features, bug fixes, and known issues.

## Features

- Support Customer Deletion by ID and Track Deletion Requests (Customer Data Removal)
- Support Transparent and Flexible Shipping Information for POS Associates and Shoppers ([No Additional Cost Shipping Promotion](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_no_cost_shipping.htm&release=264.0.0&type=5 "Create promotions in Point of Sale CMS that automatically apply no-cost shipping to eligible orders at checkout on the Point of Sale (POS) app."))
- Capture Discounts, Tariffs, and Punchout SKUs in Salesforce Order Management Integration ([SF OMS CMS Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms.htm&release=264.0.0&type=5 "Integrate the Salesforce Order Management System (OMS) connector with the Point of Sale platform."))
- Streamline Region Access Setup If Creating Users in CMS User Management ([CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company."))
- Boost Customer Confidence with Clear Loyalty Reward Information at Checkout ([Point of Sale Loyalty SPIs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_spis.htm&release=264.0.0&type=5 "Use Point of Sale's SPI to connect your loyalty program to the POS app. Make it easier to find loyalty customers and show rewards."))
- Control Multi-Tender Payment Options ([Multi-Tendering on POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_multitender_config.htm&release=264.0.0&type=5 "Accept payments across multiple credit cards and other tenders in a single transaction. Configure the supported tenders and customize their display order in your POS app."))
- Reconcile Transactions More Efficiently with Acquirer Reference Data ([Purchase Order](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_purchase_order.htm&release=264.0.0&type=5 "Explore a detailed list of Point of Sale purchase order deep links each with a clear description and supported context. Use these links to help users quickly navigate to purchase order creation and history, enhancing their experience and streamlining retail operations."))

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163811e112">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d163811e115">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e112 ">Payments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e115 ">
              <ul>
                <li>Improved stability of Verifone terminals for pairing, payments, and refunds.</li>

                <li>Closed gaps in failed order handling for transactions involving both credit card and
                  gift card via Verifone.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e112 ">Cart</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e115 ">
              <ul>
                <li>Discounts at the transaction level for quotes now show with correct negative
                  signs.</li>

                <li>Fixed spacing issues for title and deposit labels on the cart screen.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e112 ">UI</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e115 ">
              <ul>
                <li>Fixed safe management UI if no cash tender is configured.</li>

                <li>Added tariff label to previously returned products in the order return flow
                  screen.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e112 ">Stability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e115 ">
              <ul>
                <li>Fixed crash caused by duplicate customer creation calls.</li>

                <li>Resolved crash if rendering product barcode CTA in the PDP layout.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e112 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d163811e115 ">
              <ul>
                <li>Filtered terminals based on Adyen store code from CMS.</li>

                <li>Added support for passing register ID in Punchout requests using PS tags.</li>

                <li>Fixed auto-populating customer phone number in the return customer info layout.</li>

                <li>Resolved issue with reset password in login layout if no reset password layout is
                  configured.</li>

                <li>Resolved Tlog mismatch between online and offline modes for applied promotions.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>