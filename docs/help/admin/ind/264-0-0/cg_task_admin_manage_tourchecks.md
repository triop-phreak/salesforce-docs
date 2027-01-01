---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cb65976f168b235e6740ecfb301a106b82a2138ae6fad7dd32c3d819e353888
title: Manage Tour Checks for Tour Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_manage_tourchecks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_manage_tourchecks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceea6b7463276b2c81eb71f6e9baf06ad300dfde589bbdbca457982ef8f89018
description: Create vehicle and safety checks with tour checks. Associate the checks with a tour template, specify the order of the checks, and mark whether the checks are a start-of-day or end-of-day activity. After setup, the driver completes all vehicle and safety checks during the tour.
products:
  - Consumer Goods
release: "264"
---
# Manage Tour Checks for Tour Templates (Enhanced Model)

Create vehicle and safety checks with tour checks. Associate the checks with a tour template, specify the order of the checks, and mark whether the checks are a start-of-day or end-of-day activity. After setup, the driver completes all vehicle and safety checks during the tour.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34319e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34319e63 ">To manage the tour check in a tour template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34319e63 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note A tour template can’t have more than one tour check with the same check type.

1. From the App Launcher, find and select **Tour Templates**.
2. Search for and select the relevant tour template.
3. In the Related List Quick Links section, select **Tour Checks**.
4. Click **New**.
5. Provide or update the tour check, sort, and usage.
    
    The driver completes the checks sequentially based on the order specified in the sort field. The sort field value must be greater than 0 and unique for a tour check type and usage combination.
6. Save your changes.

The Can\_Updt\_Tour\_Checks\_for\_Cmpl\_Tours custom system setting syncs and updates tour check records for completed or canceled tours. It is enabled by default. The setting prevents sync failures that can happen when tour check updates occur after tour completion or cancellation. If you're upgrading to the Consumer Goods Cloud managed package Winter ’26, create Can\_Updt\_Tour\_Checks\_for\_Cmpl\_Tours custom system setting manually in Setup. Refer the [Create a Custom Setting to Run the Enhanced Effective Account Manager Sync Batch](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_enhanced_account_manager_batch.htm&release=264.0.0&type=5 "If you upgrade the Consumer Goods Cloud Managed package to Winter ’25 or later, to use the enhanced version of the Effective Account Manager Sync batch during the Apex batch process run, create the EffectiveAccountManagerSyncBatch custom setting. For all new customers of Consumer Goods Cloud, this setting is created and enabled by default.") page for steps to create the setting.