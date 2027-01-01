---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 343f5ddb86ec04e13f3c8550978833e5ca07deaedfe66ed88396dac1c6a12a9c
title: Considerations for Activation Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/order_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.order_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 065429cc07b91701cc0fc67a357580fcd0ffc132330ad0170ce3a9a9fd245046
description: Protect the integrity of your order data with activation limitations for orders and reduction orders.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Activation Limitations

Protect the integrity of your order data with activation limitations for orders and reduction orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Orders are available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Reduction
                orders are available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36605e91">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36605e91 ">To activate orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36605e91 ">Activate Orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36605e91 ">To deactivate orders and reduction orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36605e91 ">Edit Activated Orders</td>

          </tr>
        </tbody>
      </table>

- You can activate orders for active contracts but not for inactive contracts.
- You can activate orders only if they include order products.
- You can activate reduction orders for order products only if they result in positive quantities.
- After you activate an order or reduction order, you can modify order products. You can’t add or remove them.
- Before you can deactivate an order that has reduction orders, you must deactivate and delete its reduction orders.

#### See Also

- [Orders](https://help.salesforce.com/s/articleView?id=sales.order_overview.htm&release=264.0.0&type=5 "Use orders to track your customers’ requests for products and services.")
- [Reduction Orders](https://help.salesforce.com/s/articleView?id=sales.orderreduction_overview.htm&release=264.0.0&type=5 "Use reduction orders to track requests to reduce, return, deactivate, or disable a customer’s products or services.")