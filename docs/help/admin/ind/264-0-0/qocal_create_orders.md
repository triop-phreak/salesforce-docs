---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ebdd7b4cd48a434ed1b8adf8d0beda3375dc924218e60aac70a5f3956510b2d
title: Create an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64bb2ff38b969e545e70eb5342c76c1147e32c44109dec00bf82f7bbb6b8b42f
description: Skip the quotation and approval phases for straightforward transactions by generating an order record directly. This process enables you to manage sales that require immediate fulfillment without preliminary quote documentation.
products:
  - Revenue Cloud
release: "264"
---
# Create an Order

Skip the quotation and approval phases for straightforward transactions by generating an order record directly. This process enables you to manage sales that require immediate fulfillment without preliminary quote documentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136814e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136814e69 ">To create orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136814e69 ">PlaceOrder API permission set</td>

          </tr>
        </tbody>
      </table>

1. On the Orders tab, click **New Order**.
2. Enter the order details such as account name, order start date, status, and any other necessary information.
3. Save your changes.
4. Select the **Related** tab.
5. In the Application Usage Assignments section, click **New**.
6. For Application Usage Type, enter RevenueLifecycleManagement.
7. Save your changes.
8. Click **Lines**.
9. Browse and add products to the order.
    
    The added products appear in the Order Products section.

#### See Also

- [Revenue Cloud Developer Guide: Place Order (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_order.htm)
- [Create and Submit an Order](https://help.salesforce.com/s/articleView?id=ind.dro_create_and_submit_standard_orders.htm&language=en_US)