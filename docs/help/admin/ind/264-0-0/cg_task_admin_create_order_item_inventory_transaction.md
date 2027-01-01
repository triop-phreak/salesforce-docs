---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a148c1af3d57d9f3091ad43d8189b356d6a7d4202e4f6d597bf416eb54e2a5d
title: Create an Order Item Inventory Transaction (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_order_item_inventory_transaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_item_inventory_transaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c88b905c1515ba9b0b12af33d15532f38892f3975a08bd9d4b7e22d8e3b15bdb
description: An order item template can be associated with multiple inventory templates and inventory transaction templates.
products:
  - Consumer Goods
release: "264"
---
# Create an Order Item Inventory Transaction (Enhanced Model)

An order item template can be associated with multiple inventory templates and inventory transaction templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19094e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e64 ">To create order item inventory transaction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Order Item Templates**.
2. Select a template.
3. Click **Order Item Inventory Transactions** | **New Order Item Inventory Transactions**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19094e135">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19094e138">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d19094e135 d19094e138 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e135 ">Order Item Inventory Transaction Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e138 ">Name of an order item inventory transaction.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e135 ">Order Item Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e138 ">Name of an order item template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e135 ">Inventory Control Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e138 ">Name of an inventory control template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e135 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19094e138 ">Indicates whether an order payment inventory transaction mapping is active.</td>

              </tr>
            </tbody>
          </table>
    
    You can add the same set of inventory control template and inventory transaction template only one time.
5. Save your changes.