---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c8c471912d9d5d49dc142706e059609c14ba70a5aa06c771cdb61d517a87b7a
title: Associate Footprints to an Annual Emissions Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_associate_footprints_to_annual_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_associate_footprints_to_annual_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d54b5c11960b9027a6f6e4c50760863cd86c4ecac80fc4cf9d93c7decd4239f
description: Enhance your inventory calculations by relating carbon footprints to the annual emissions inventory in bulk and by selecting the footprint stages of the carbon footprints. Only the carbon footprints in the stages that you select are associated with the inventory.
products:
  - Net Zero
release: "264"
---
# Associate Footprints to an Annual Emissions Inventory

Enhance your inventory calculations by relating carbon footprints to the annual emissions inventory in bulk and by selecting the footprint stages of the carbon footprints. Only the carbon footprints in the stages that you select are associated with the inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4874e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4874e72 ">To create and modify an annual emissions inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4874e72 ">Carbon Accounting User AND Lock and Recalculate Carbon Footprints User</td>

          </tr>
        </tbody>
      </table>

To associate the annual emissions inventory to the carbon footprints, you must have the Create and Edit access to the annual emissions inventory and the associated carbon footprints. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From the App Launcher, find and select **Annual Emissions Inventories**.
2. Open an emissions inventory.
3. From the actions menu, select **Associate Footprints**.
4. Select one or more stages for each footprint.
    
    Net Zero Cloud associates footprints with the same reporting year as the annual emissions inventory, for an account and its child accounts. If multi-level hierarchy is enabled, the Associate Footprints feature doesn't support associations beyond two levels of hierarchy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note When adding a custom footprint stage, ensure the footprint stage API name length doesn't exceed 18 characters.
5. Click **Associate**.
    
    If you don’t want to recalculate the emissions inventory, manually lock the records.
6. From the actions menu, select **Recalculate**.
    
    When you recalculate the annual emissions inventory, you recalculate all the related child records.