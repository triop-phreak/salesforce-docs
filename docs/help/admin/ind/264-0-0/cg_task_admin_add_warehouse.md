---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5627d3925aba0d992de901379a87e5d5d4866493e93c1a68218a815e6123ab9
title: Add a Warehouse (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_warehouse.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_warehouse.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f42a36719572feed1f68e158a6d933755a1d479e5dea8fd58623ce796cbc9163
description: Create a warehouse record to store the details of the location at which your products are stored.
products:
  - Consumer Goods
release: "264"
---
# Add a Warehouse (Enhanced Model)

Create a warehouse record to store the details of the location at which your products are stored.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34695e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e64 ">To create warehouses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Warehouses**, and then click **New**.
2. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34695e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34695e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34695e120 d34695e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Warehouse Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Name of the warehouse.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Business Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Business unit to which the warehouse belongs.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Sales org to which the warehouse belongs.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">GLN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Global Location Number of the warehouse.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34695e120 d34695e123 ">Description </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Description of the warehouse in the languages that are configured for the sales
                  organization.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34695e120 d34695e123 ">Address</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">State</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">State in which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Country</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Country in which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">International Postal Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">International ZIP code at which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">City</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">City in which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Street</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Street at which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Postbox</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Postbox that's used by the warehouse.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Is Postbox</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Indicates whether the warehouse address is a postbox address.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">House Number</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Number of the warehouse building.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">District</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">District in which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">County</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">County in which the warehouse is located.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Latitude</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Latitude details of the warehouse's location.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Longitude</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Longitude details of the warehouse's location.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Address Note</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Any additional information to locate the warehouse.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34695e120 d34695e123 ">Communication</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Phone 1/2</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Phone number of the warehouse.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Fax</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Fax number of the warehouse.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e120 ">Email</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34695e123 ">Email address of the warehouse.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.