---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2604f3bccc77e0315f624829bb7a1e0c17bb6a51405866f00c0bbe6d71880a
title: Consume Serialized Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_consume_serialized_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_consume_serialized_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 324c0b6721590f7e3078b2ff54bd1020cfe57e6b0a06ac5641ab0d67574f45ac
description: When an item is used during a field service appointment, create a product consumed record to adjust your inventory numbers accordingly. You can add products consumed to work orders or work order line items. You can also track product consumption at the line item level to know which products were used for each line item’s tasks.
products:
  - Field Service
release: "264"
---
# Consume Serialized Inventory

When an item is used during a field service appointment, create a product consumed record to adjust your inventory numbers accordingly. You can add products consumed to work orders or work order line items. You can also track product consumption at the line item level to know which products were used for each line item’s tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86358e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">To view products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">Read on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">To create or delete products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">Edit on work orders AND Read on product items</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">To create products consumed for products that support serial numbers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">Create on products consumed</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">To update products consumed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">Edit on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">To consume products for products that support serial numbers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86358e69 ">Edit on work orders AND Read on product items AND Read on serialized products</td>

          </tr>
        </tbody>
      </table>

Use your organization’s best practices to define a process for associating an asset with the consumed serialized product.

1. Create a product consumed.
    1. Open the work order.
    2. On the Related tab, go to Products Consumed and click **New**.
    3. If applicable, enter a work order line item. The work order is auto-populated.
    4. Select the serialized **Product Item**.
    5. Enter 0.00 for the **Quantity Consumed**.
    6. Add context in the **Description** field.
    7. Click **Save**.
2. Set the product consumed state.
    1. Go to the work order’s **Related** list.
    2. Select the product consumed.
    3. Go to the product consumed **Related** list.
    4. On Product Consumed State, select **New**.
    5. Use the lookup field to select a **Serialized Product**.
    6. For the **Consumed State**, select Consumed or Withdrawn indicates that the product was previously dispatched but taken out of circulation for repair.
    7. Click **Save**.
    8. Repeat the steps for all serialized products included in the product consumed.
3. Consume the product.
    1. Edit the **Product Consumed**.
    2. Select **Consumed**.
    3. Enter the **Quantity Consumed.**
    4. Click **Save**.