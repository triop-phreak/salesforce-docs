---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8c7a121a0c3f86fb329313cb8fe97d69ce731c55abab9b93628237c9cbc665d
title: Lock Annual Emissions Inventory Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_lock_record_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cb16f4e26b1d5f773deebb4f0245a57defb46b6562437e6dec705bdb6cfe70c
description: Lock annual emissions inventory records to prevent changes, exclude them from recalculations, and to ensure governance of your sustainability data. When you lock a record, all its related child records are also locked.
products:
  - Net Zero
release: "264"
---
# Lock Annual Emissions Inventory Records

Lock annual emissions inventory records to prevent changes, exclude them from recalculations, and to ensure governance of your sustainability data. When you lock a record, all its related child records are also locked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46482e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46482e72 ">To create and modify an annual emissions inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46482e72 ">Carbon Accounting User AND Lock and Recalculate Carbon Footprints User</td>

          </tr>
        </tbody>
      </table>

Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including locking or unlocking, or viewing the Lock actions menu item on the record. To enable a user to view or modify records created by other users, your Salesforce admin must grant the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the App Launcher, find and select **Annual Emissions Inventories**.
2. Open an emissions inventory.
3. From the actions menu, select **Lock**.