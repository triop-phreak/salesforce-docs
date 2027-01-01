---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f31d2904bda35671528cbbb6387c8e06bc0f0a69b5d4b73cdd19c334952f55e
title: Create a Custom Setting to Run the Enhanced Effective Account Manager Sync Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_custom_setting_enhanced_account_manager_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_enhanced_account_manager_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3708025839c01043a3b70d695bcfd8edf5571915dce31fc8e9f14a1db37f052c
description: If you upgrade the Consumer Goods Cloud Managed package to Winter ’25 or later, to use the enhanced version of the Effective Account Manager Sync batch during the Apex batch process run, create the EffectiveAccountManagerSyncBatch custom setting. For all new customers of Consumer Goods Cloud, this setting is created and enabled by default.
products:
  - Consumer Goods
release: "264"
---
# Create a Custom Setting to Run the Enhanced Effective Account Manager Sync Batch

If you upgrade the Consumer Goods Cloud Managed package to Winter ’25 or later, to use the enhanced version of the Effective Account Manager Sync batch during the Apex batch process run, create the EffectiveAccountManagerSyncBatch custom setting. For all new customers of Consumer Goods Cloud, this setting is created and enabled by default.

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
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99015e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99015e62 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99015e62 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The enhanced version improves performance as the batch doesn’t recreate existing account team members from account managers for each batch run. The batch creates or updates an account team member record for changes in account managers.

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Find System Setting, and then click **Manage**.
3. To add a setting, click **New**.
4. For the Name field, enter EffectiveAccountManagerSyncBatch.
5. For the Description field, enter Runs the enhanced EffectiveAccountManagerSync batch process..
    
    You can leave the Value field as blank.
6. Save your changes.