---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff9b6c021ac8c5bdd843cda42b4c51242e389ebfd49b9eff3c47f9a9144a4f5
title: Sync Display Attachments with Named Fetch Trees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/custom_sync_create_files_and_named_fetch_trees_for_display_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.custom_sync_create_files_and_named_fetch_trees_for_display_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d3fb0a2388c9234aa288e1e5c6b0348cc46c3690bff50f07764425bc1e1cdd2
description: To sync display data and images to the Consumer Goods offline mobile app, add images as attachments and create a named fetch tree for the display object in Consumer Goods Cloud. Sync the attachments and define how to show them on a new tab using a named fetch tree in the Sync Management app.
products:
  - Consumer Goods
release: "264"
---
# Sync Display Attachments with Named Fetch Trees

To sync display data and images to the Consumer Goods offline mobile app, add images as attachments and create a named fetch tree for the display object in Consumer Goods Cloud. Sync the attachments and define how to show them on a new tab using a named fetch tree in the Sync Management app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45556e62">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45556e62 ">To configure file related list and add image as icon</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45556e62 ">
              <p style="margin-bottom:0;">CGCloud Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Display, go to **Page Layouts**.
2. Select **Display Layout** and then click **Related Lists**.
3. Drag **Files** to the Related Lists section.
4. Save your changes.
5. Attach sample images to a display record.
    1. In the Display tab, open multiple display records.
    2. In the Related tab of a display record, upload few sample JPG files as image attachments.
    3. Save your changes.
6. Create an named fetch tree query for Display records, including the attachments.
    1. In Sync Configuration, click **Named Fetched Tree**.
    2. Click **New** and enter these details:
        
        | Field | Value |
        | --- | --- |
        | Fetch Tree Name | NFT\_Display |
        | Object Name | Display\_\_c |
        | Join Field | Account\_\_c |
        | Where | Sales\_Org\_\_c = $User.cgcloud\_\_Sales\_Org\_\_c |
    3. Save your changes and click **Back**.
7. Create a second level in the named fetch tree.
    1. Click plus (+) in NFT\_Display and enter these details:
        
        | Field | Value |
        | --- | --- |
        | Object Name | ContentDocumentLink |
        | Join Field | LinkedEntityId |
        | Parent Join Field | Id |
    2. Save your changes and click **Back**.
    3. Add additional nested levels to the named fetch tree with a specific configuration at each level.
        
        ![The nested named fetch tree queries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_named_fetch_tree_nested_sync.png)
    4. Save your changes and click **Back**.
8. Test the named fetch tree configuration and review the attachments that will be synchronized for a list of account IDs.
    1. To evaluate the record, in the NFT\_Display row, click ![This gear icon opens the evaluation page for a named fetch tree.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_named_fetch_tree_test_attachment_sync.png).
    2. On the Evaluate NFT (NFT\_Display ) page, in Root Ids, enter a comma-separated list of account IDs.
    3. In Replace $user Macro with, select a sales rep user.
    4. Click **Execute**.
        
        The Results section lists the records for each level to be sync.
        
        ![The output view after evaluating the named fetch tree for display records and respective attachments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_named_fetch_tree_nested_evaluate_sync.png)
    5. Save your changes and click **Back**.
9. To sync the display records and the attachments using named fetch tree, disable the Display tracked object.
    1. In the Sync Configuration tab, click **Tracked Objects**.
    2. To deactivate the Display tracked object, on the Tracked Object page, in the list of tracked objects, next to **Display**, click ![This green check mark indicates that the tracked object is active.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_green_check_icon_disable_display_tracked_object.png).
10. To trigger the loading of the named fetch tree from the offline mobile app, configure the `ReplicationCallback` function.
    
    Named fetch trees aren't loaded automatically during each sync. Trigger them manually from the offline mobile app after sync.
    
    1. In Visual Studio Code based Modeler, open BoSfReplicationCallbacks.RequestOnDemandDataAsync.bl.js.
    2. Add a function `loadCustomerDisplay` parallel to `loadCustomerSalesFolder`.
        
        ```
        ​​var loadCustomerDisplay = function (result) {
          idsOfAccountDisplayForSync = me.removeLocalIDs(me.getPropertyValuesFromArray(result.ManagedCustomers, "AccountID"));
          if (idsOfAccountSalesFolderForSync.length > 0) {
            request.addRequest('NFT_Display', idsOfAccountDisplayForSync);
          }
        };
        ```
    3. Add the call of the `loadCustomerDisplay` function with the signature in this format: `function(result){: loadCustomerDisplay(result);`
        
        ![This code snippet demonstrates calling of the loadCustomerDisplay function with the signature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_trigger_loading_named_fetch_tree.png)