---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0e0cd3614af45213ff19ce20fbf90ae34f7f4c128561580e57671f64f5bf3d0
title: Create an Inventory Transaction Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_inventory_transaction_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_transaction_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01e0bb6db4180ffb144df3cbc67312af9d2ff544dd6300f5e2d3c6400ae83f05
description: To define the movement behavior of an inventory, create an inventory transaction template. For example, when a standard order is released, the number of units of an item that's delivered as a part of the order gets deducted from the available inventory. To ensure inventory control for an order item, set up Inventory Control of the order item template.
products:
  - Consumer Goods
release: "264"
---
# Create an Inventory Transaction Template

To define the movement behavior of an inventory, create an inventory transaction template. For example, when a standard order is released, the number of units of an item that's delivered as a part of the order gets deducted from the available inventory. To ensure inventory control for an order item, set up Inventory Control of the order item template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46305e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e63 ">To create inventory transaction templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Inventory Transaction Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46305e119">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46305e122">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d46305e119 d46305e122 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Inventory Transaction Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">Name of the inventory transaction template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Transaction Control</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">
                  <p>Type of inventory transaction. The types are:</p>
                  <ul>
                    <li>Add</li>
                    <li>Withdraw</li>
                    <li>Neutral</li>
                    <li>Current</li>
                    <li>Current to Orderer</li>
                    <li>Orderer to Current</li>
                    <li>Audit</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">Indicates whether a template is active. You can use only active templates to create
                  inventory transactions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Initial</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">Indicates whether a transaction is initial.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Transaction Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">
                  <p>Type of transaction made. The options are:</p>
                  <ul>
                    <li>Addition</li>
                    <li>Withdrawal</li>
                    <li>Balance</li>
                    <li>Void</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">Sales org of the inventory transaction template. You can edit this field only when
                  you create an inventory transaction template.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d46305e119 d46305e122 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">Description of the inventory transaction template in the languages configured for
                  the sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d46305e119 d46305e122 ">Inventory References </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e119 ">Use Inventory Reference 1/2/3/4/5</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46305e122 ">
                  <p>Indicates whether inventory reference is used. </p>
                  <p style="margin-bottom:0;">If in an order template, inventory
                    reference is selected, then templates that have inventory reference are applicable for
                    the orders that are created using the order template. For example, if Use Inventory
                    Reference 1 is selected for the inventory transaction template A, and in an order
                    template, Inventory Reference 1 is set to Default user, then the inventory transaction
                    template A is applicable for orders that are created using the order
                    template.</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

#### See Also

- [Create an Order Item Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_order_item_template.htm&type=5&language=en_US)