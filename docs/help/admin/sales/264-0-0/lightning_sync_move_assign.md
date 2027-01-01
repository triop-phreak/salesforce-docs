---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9894ac90ecd2036d274be595c00cb5892103b1d86d400d359fd79a1e58cc1e10
title: Assign Einstein Activity Capture User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7c8c9f64e0f0c7e7b90094a715183201ecd1ff8f3aea62c1fd926dbaa54bdda
description: Before your migrating users can use Einstein Activity Capture, they must have an Einstein Activity Capture user permission.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Einstein Activity Capture User Permissions

Before your migrating users can use Einstein Activity Capture, they must have an Einstein Activity Capture user permission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49312e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49312e38 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49312e38 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49312e38 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49312e38 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Depending on the Salesforce licenses that your users have today, some users have the user permission already. For others, you must assign it manually. In some cases, additional licenses must be purchased. These considerations could impact when your users get access to Einstein Activity Capture features and sync. See [Considerations for Migrating to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_consider.htm&type=5&language=en_US).

Verify which users still need an Einstein Activity Capture permission assigned to them.

1. To see a complete list of users, go to the Configuration tab, and click **Download a list of Lightning Sync users**.
    
    ![Downloads users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/lightning_sync_ma__turn_off_ls.png)
2. To see users by configuration, open the migrated configuration, and check the User assignments.
    
    - Users who show \[Lightning Sync\] after their name must be assigned one of the Einstein Activity Capture user permissions. Those users are still using Lightning Sync.
    - Users who show \[Einstein Activity Capture\] after their name are already assigned one of the user permissions. These users are already syncing using Einstein Activity Capture, and they have access to Einstein Activity Capture features that were added to their configurations.
    
    ![User assignments in migrated configurations showing which product is syncing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/lightning_sync_ma__edit_config.png)
3. Obtain the necessary [Einstein Activity Capture user permissions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_perms.htm&type=5&language=en_US), if you haven’t already.
4. Assign Einstein Activity Capture user permissions to the users who need it. See [Select Who Can Use Einstein Activity Capture](https://help.salesforce.com/articleView?id=sales.aac_setup_select_users.htm&type=5&language=en_US).