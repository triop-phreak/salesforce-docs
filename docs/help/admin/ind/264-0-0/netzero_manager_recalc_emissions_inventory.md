---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 752fdd12385b0e85ee4682a1dae9b9db4b79c23eba72eea94ce9594d62351d6c
title: Recalculate an Annual Emissions Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_recalc_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6fd05cb68872f22798b68848e433836c475313d00b1cb6025e6bfad758f6e83
description: Recalculate your emissions inventory records when you update your data. When you recalculate an inventory record, all its related child records are also recalculated. The amount of time needed to recalculate depends on the number of records that you have in Net Zero Cloud. Salesforce recommends that you run a full recalculation overnight or on a weekend.
products:
  - Net Zero
release: "264"
---
# Recalculate an Annual Emissions Inventory

Recalculate your emissions inventory records when you update your data. When you recalculate an inventory record, all its related child records are also recalculated. The amount of time needed to recalculate depends on the number of records that you have in Net Zero Cloud. Salesforce recommends that you run a full recalculation overnight or on a weekend.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30778e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30778e75 ">To create and modify an annual emissions inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30778e75 ">Carbon Accounting User AND Lock and Recalculate Carbon Footprints User</td>

          </tr>
        </tbody>
      </table>

When you change data, sometimes all the changes don’t cascade to the inventory records related to your data. For example, if you change the reporting year for the carbon footprint record, Net Zero Cloud doesn’t recalculate the inventory records that use the carbon footprint record’s data. In this case, your annual emissions inventory records can get out of sync.

If you don’t want to recalculate the emissions inventory, manually lock the records. See [Lock Annual Emissions Inventory Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record_emissions_inventory.htm&release=264.0.0&type=5 "Lock annual emissions inventory records to prevent changes, exclude them from recalculations, and to ensure governance of your sustainability data. When you lock a record, all its related child records are also locked.").

Only the user who created the record or who has Modify All Records access to the record can view or modify that record, including recalculate, or viewing the Recalculate actions menu item on the record. To enable a user to view or modify records created by other users, your Salesforce admin must grant the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the App Launcher, find and select **Annual Emissions Inventories**.
2. Open an emissions inventory.
3. From the actions menu, select **Recalculate**.