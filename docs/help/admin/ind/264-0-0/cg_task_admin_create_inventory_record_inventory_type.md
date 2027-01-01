---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6777ca167b53ccc79af1c4e036910e65bc6ce0b67be0f051e85b6d216ed89b0b
title: Create an Inventory Record for Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_inventory_record_inventory_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_inventory_record_inventory_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7290b75ad08a14c5582ae9d6eaf4a8211293e75dd9d744833b6544984c2aa907
description: "To track the products that reps deal with, create inventory records. Define quotas for reps and customers for controlled distribution of specific products based on legal requirements or company rules. You can create three types of inventory records: Inventory, Quota, or Cash Float. The properties of an inventory record depend on the inventory control template that you use to create the inventory. You can also add other attributes to the inventory, such as the initial quantity of the inventory. You can define the inventory or the quota for a sales rep or a customer on multiple levels based on the organization unit and the customer hierarchy."
products:
  - Consumer Goods
release: "264"
---
# Create an Inventory Record for Consumer Goods Cloud

To track the products that reps deal with, create inventory records. Define quotas for reps and customers for controlled distribution of specific products based on legal requirements or company rules. You can create three types of inventory records: Inventory, Quota, or Cash Float. The properties of an inventory record depend on the inventory control template that you use to create the inventory. You can also add other attributes to the inventory, such as the initial quantity of the inventory. You can define the inventory or the quota for a sales rep or a customer on multiple levels based on the organization unit and the customer hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13012e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e64 ">To create an inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e64 ">
              <p>Consumer Goods Cloud Inventory Manager</p>
              <p>OR</p>
              <p>Consumer Goods Cloud Sales Rep OR
                CGCloud Retail Sales User</p>
              <p>OR</p>
              <p>Consumer Goods Cloud Supervisor OR CGCloud Retail
                Supervisor User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Tour Driver OR CGCloud Tour Drive</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Inventory**, and then click **New**.
2. Select the record type that you want to create:
    
    - Inventory
    - Quota
    - Cash Float
3. Click **Next**.
4. Select an inventory template.
5. Select an attribute value, and then click **Next**.
6. Enter the required information, and then click **Next**.
7. On the Inventory Edit page, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13012e181">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13012e184">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13012e181 d13012e184 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Record Type </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">
                  <p>Type of inventory record.</p>
                  <ul>
                    <li>Cash Float</li>
                    <li>Inventory</li>
                    <li>Quota</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Initial Inventory</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Initial transaction value for the inventory record.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Phase</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">
                  <p>Current phase of the inventory record. The options are: </p>
                  <ul>
                    <li>Active</li>
                    <li>Closed</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Invalid</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Indicates whether the inventory record is invalid.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Inventory Name </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Name of the inventory record. This field is auto-populated.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Balance</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Available inventory. Calculated as the sum of balance inventory and inventory
                  available in unaccounted transactions.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Description of the inventory record.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Sales Org </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Sales org of the inventory.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13012e181 d13012e184 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Description of the inventory record in languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13012e181 d13012e184 ">Template</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Inventory Template </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Inventory template that's used to create the inventory record. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Inventory Control Measure </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Unit of measure defined for the inventory.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13012e181 d13012e184 ">Period</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Start date of the validity period of the inventory record.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">End date of the validity period of the inventory record.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13012e181 d13012e184 ">Allocation</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Product binding for the inventory. Cash float inventory types aren’t bound to
                  products.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">User allocated to the inventory.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Customer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Customer allocated to the inventory. Depends on the template selected.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Tour</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Tour allocated to the inventory. Depends on the template selected.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e181 ">Vehicle</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13012e184 ">Vehicle allocated to the inventory. Depends on the template selected.</td>

              </tr>
            </tbody>
          </table>
8. Save your changes.