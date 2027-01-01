---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36750b86f77252c36eb105e02c43aef002fa2115ea67fc0cff79dbb2d32b22b3
title: Configure Field-Level Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253350fffb72ec116e3c908a9962899a1e44d4ebc1e652f1341a4adc441d7065
description: Give the System Administrator profile permissions to access specific fields on order-related objects. These permissions allow users to access Order Management functionality.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Field-Level Security

Give the System Administrator profile permissions to access specific fields on order-related objects. These permissions allow users to access Order Management functionality.

1. If you’re using person accounts to represent individual shoppers, verify that they’re enabled and configured in your org.
2. From Setup, in the Quick Find box, find and select **Profiles**.
3. Select **System Administrator**.
4. In the Fields-Level Security section, find Order and click **View**.
5. Click **Edit**.
6. Assign Edit Access and Read Access for each object in the table. Some of the permissions and objects aren’t available in ever version of Order Management. Don’t worry. Fill out the available objects and permissions that are visible in your organization.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13619e93">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13619e96">Read Access</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13619e99">Edit Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Location (Growth Only)</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">N/A</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Assigned Fulfillment Order Count</li>

                    <li>Fulfillment Order Capacity</li>

                    <li>Priority</li>

                    <li>Track Fulfillment Order Capacity</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Order</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">
                  <ul>
                    <li>Order Amount</li>

                    <li>Order Management Reference Identifier</li>

                    <li>Total Adjusted Delivery Amount</li>

                    <li>Total Adjusted Delivery Tax</li>

                    <li>Total Adjusted Delivery Amount with Tax</li>

                    <li>Total Adjusted Product Amount</li>

                    <li>Total Adjusted Product Tax</li>

                    <li>Total Adjusted Product Amount with Tax</li>

                    <li>Total Delivery Distributed Adjustments</li>

                    <li>Total Delivery Distributed Adjustment Tax</li>

                    <li>Total Delivery Distributed Adjustments with Tax</li>

                    <li>Total Product Distributed Adjustments</li>

                    <li>Total Product Distributed Adjustment Tax</li>

                    <li>Total Product Distributed Adjustments with Tax</li>

                    <li>Total Tax</li>

                    <li>Total with Tax</li>

                  </ul>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Billing Email Address</li>

                    <li>Billing Phone Number</li>

                    <li>Bill To Contact</li>

                    <li>Order Name</li>

                    <li>Order Reference Number</li>

                    <li>Ordered Date</li>

                    <li>Sales Channel</li>

                    <li>Sales Store</li>

                    <li>Tax Locale Type</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Order Product</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 "><a name="om_impl_field_level_security__ul_jnk_cgc_tzb"><!-- --></a>
                  <ul id="om_impl_field_level_security__ul_jnk_cgc_tzb">
                    <li>Adjusted Product Subtotal</li>

                    <li>Adjusted Product Subtotal Tax</li>

                    <li>Adjusted Product Subtotal with Tax</li>

                    <li>Distributed Order Adjustments</li>

                    <li>Distributed Order Adjustments Tax</li>

                    <li>Distributed Order Adjustments with Tax</li>

                    <li>Gross Unit Price</li>

                    <li>Product Adjustments with Tax</li>

                    <li>Total Adjustments</li>

                    <li>Total Adjustments Tax</li>

                    <li>Total Adjustments with Tax</li>

                    <li>Total Amount with Tax</li>

                    <li>Total Tax</li>

                  </ul>
                </td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Line Number</li>

                    <li>Order Delivery Group</li>

                    <li>Reserved at Location</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Order Adjustment Group</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">N/A</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Description</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Order Delivery Group</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">N/A</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Deliver to Address</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Shipment (Growth Only)</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">N/A</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Expected Delivery Date</li>

                    <li>Fulfillment Order</li>

                    <li>Return Order</li>

                    <li>Shipping Provider</li>

                    <li>Status</li>

                    <li>Tracking Number</li>

                    <li>Tracking URL</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e93 ">Shipment Item</td>

                <td data-label="Read Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e96 ">N/A</td>

                <td data-label="Edit Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d13619e99 ">
                  <ul>
                    <li>Return Order Line Item</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")